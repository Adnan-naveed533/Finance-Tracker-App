import {Spin} from "antd";

const Loader = () =>{

    return(
        <div className="flex justify-center items-center h-screen !text-white bg-black">

            <Spin tip="loading" size="large" />

        </div>
    )
}

export default Loader;