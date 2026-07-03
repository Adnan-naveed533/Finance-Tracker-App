import TransactionModel from "../Transaction/Transaction.model.js";

export const getRepot = async (req,res) =>{
    try{

        const {id,role} =req.user;
        console.log(id,role);
        let transactions =[];
        if(role === "admin"){
           transactions =await TransactionModel.find().lean();
        }else{
           transactions =await TransactionModel.find({
                userId:id,
            }).lean();
        }
        
        let totalCredit=0;
        let totalDebit=0;

        transactions.forEach((txn) => {
            if(txn.transactionType === "cr"){
                totalCredit+=txn.amount;
            }else if(txn.transactionType === "dr"){
                totalDebit+=txn.amount;
            }
        });

        const totalTransaction =transactions.length;
        const balance = totalCredit - totalDebit;

        const estimate= (value) => Math.floor(value + value * 0.15);
        //for daily chart
        const dailyMap={};

        transactions.forEach((txn)=>{
            const date = new Date(txn.createdAt).toISOString().slice(0,10);
             dailyMap[date] =(dailyMap[date]|| 0) + txn.amount ;
        });

        const last30Days = [];
        for(let i =29;i>=0;i--){
            const d = new Date();
            d.setDate(d.getDate() - i);
             const dateSTR = d.toISOString().slice(0,10);
             last30Days.push({
                date:dateSTR,
                total:dailyMap[dateSTR] || 0,
             })
        }


        res.status(200).json({
            summary:{
                totalTransaction,
                totalCredit,
                totalDebit,
                balance,

                totalTransactionEstimate: estimate(totalTransaction),
                totalCreditEstimate:estimate(totalCredit),
                totalDebitEstimate:estimate(totalDebit),
                balanceEstimate: estimate(balance),
            },
            chart:last30Days
        });
         
    }catch(err){
        res.status(500).json({
            message:err.message || "Internal Server Error",
        });
    }
};
export const getDetailedReport = async (req, res) => {
    try {
        const { id, role } = req.user;
        const { startDate, endDate } = req.query;

        let query = {};
        if (role !== "admin") {
            query.userId = id;
        }

        if (startDate && endDate) {
            query.createdAt = {
                $gte: new Date(startDate),
                $lte: new Date(new Date(endDate).setHours(23, 59, 59, 999))
            };
        }

        const transactions = await TransactionModel.find(query).lean();

        // Credit & Debit summary
        let totalCredit = 0, totalDebit = 0;
        transactions.forEach((txn) => {
            if (txn.transactionType === "cr") totalCredit += txn.amount;
            else if (txn.transactionType === "dr") totalDebit += txn.amount;
        });

        // Monthly breakdown
        const monthlyMap = {};
        transactions.forEach((txn) => {
            const month = new Date(txn.createdAt).toISOString().slice(0, 7);
            if (!monthlyMap[month]) monthlyMap[month] = { credit: 0, debit: 0 };
            if (txn.transactionType === "cr") monthlyMap[month].credit += txn.amount;
            else if (txn.transactionType === "dr") monthlyMap[month].debit += txn.amount;
        });

        const monthlyData = Object.keys(monthlyMap).sort().map(month => ({
            month,
            credit: monthlyMap[month].credit,
            debit: monthlyMap[month].debit,
        }));

        // Payment method breakdown
        const paymentMap = {};
        transactions.forEach((txn) => {
            if (!paymentMap[txn.paymentMethod]) paymentMap[txn.paymentMethod] = 0;
            paymentMap[txn.paymentMethod] += txn.amount;
        });

        const paymentData = Object.keys(paymentMap).map(method => ({
            name: method,
            value: paymentMap[method],
        }));

        res.status(200).json({
            summary: {
                totalTransaction: transactions.length,
                totalCredit,
                totalDebit,
                balance: totalCredit - totalDebit,
            },
            monthlyData,
            paymentData,
            pieData: [
                { name: "Credit", value: totalCredit },
                { name: "Debit", value: totalDebit },
            ]
        });

    } catch (err) {
        res.status(500).json({
            message: err.message || "Internal Server Error",
        });
    }
};