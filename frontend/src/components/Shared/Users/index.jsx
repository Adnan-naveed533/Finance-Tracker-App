import { EyeInvisibleFilled, EyeOutlined, SearchOutlined } from "@ant-design/icons";
import { Button, Card,Form,Input, Select, Table } from "antd";
import { useEffect, useState } from "react";
import { toast } from "react-toastify";
import http from "../../../utils/http.js";
const {Item} = Form;
import useSWR, { mutate } from "swr";
import fetcher from "../../../utils/fetcher.js";
import { formatDate } from "../../../utils/date.js";

const Users = ()=>{
    
    const [loading,setLoading] = useState(false);
    const [users,setUsers] = useState([]);
    const [no,setNo] = useState(0);
    const [pagination,setPagination] = useState({
        current: 1,
        pageSize: 5,
        total:0
    });
 
    const columns =[
        {
            title:"Role",
            dataIndex:"role",
            key:"role",
            render: (text) => {
                const isAdmin = text?.toLowerCase() === "admin";
                return (
                    <span className={`px-3 py-1 rounded-md font-bold text-xs uppercase ${
                        isAdmin 
                            ? "bg-green-100 text-green-700"  // CR ke liye Green background aur text
                            : "bg-red-100 text-red-700"      // DR ke liye Red background aur text
                    }`}>
                        {text}
                    </span>
                );
            }
        },
        {
            title:"Full Name",
            dataIndex:"fullname",
            key:"fullname",
            className:"capitalize"
        },
        {
            title:"Mobile",
            dataIndex:"mobile",
            key:"mobile",
            className:"capitalize"
        },
        {
            title:"Email",
            dataIndex:"email",
            key:"email",
            className:"capitalize"

        },
        {
            title:"Data",
            dataIndex:"createdAt",
            key:"createdAt",
            render:(date) => formatDate(date)
            
        },
   
        {
            title:"Status",
            dataIndex:"status",
            key:"status",
            className:"capitalize",
           render: (status,obj) => (
                status ? <Button shape="circle"
                 icon={<EyeOutlined />}
                 className="!bg-green-500 !text-white"
                 onClick={() =>onStatus(obj)}
                 loading={loading}
                 /> 
                 
                :
                <Button  
                 shape="circle"
                 icon={<EyeInvisibleFilled/>}
                 className="!bg-rose-400 !text-white"
                 onClick={() =>onStatus(obj)}
                 loading={loading}
                 />
            )
        }
    ]


    const fetchUsers =async (page = 1, pageSize = 5) =>{
        try{
            setLoading(true);
            const res =await http.get(`/api/user/get?page=${page}&limit=${pageSize}`);
            const {data,total} =res.data;
            setUsers(data);
            setPagination({
                current:page,
                pageSize:pageSize,
                total:total
            })

        }catch(err){
            toast.error("Failed to fetch transaction");
        }finally{
            setLoading(false);
        }
    }

    useEffect(() =>{
        fetchUsers(
            pagination.current,
            pagination.pageSize
        );
    },[no])
    
    const onStatus = async (obj) =>{
       try{
        setLoading(true);
        await http.put(`/api/user/status/${obj._id}`,{status:!obj.status});
        toast.success("Status Updated Successfully !");
        setNo(no+1);
       }catch(err){
        toast.error(err?.response?.data?.message || err.message);

       }finally{
        setLoading(false);
       }
    }

     const handleTableChange = (pagination) =>{
        fetchTransactions(pagination.current,pagination.pageSize);
    }
  

   return(
        <div>
            <div className="grid">
                <Card 
                title = "Transaction"
                style={{overflowX:"auto",background: "#f5f5f5"}}
                extra={
                    <div className="mt-2 md:mt-0 flex flex-col md:flex-row gap-3">
                        <Input
                        placeholder="Search by all"
                        prefix={<SearchOutlined/>}
                        />
                    </div>
                }
                >
                    <Table
                    columns={columns}
                    dataSource={users}
                    scroll={{x:"max-content"}}
                    loading={loading}
                    rowKey="_id"
                    onChange={handleTableChange}
                    pagination={pagination}
                    />

                </Card>
            </div>
        </div>

   )
}
export default Users;