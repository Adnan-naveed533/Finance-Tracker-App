import { Layout, theme } from 'antd';

const { Header, Footer, Content } = Layout;

const Homelayout = ({ children }) => {
    const {
        token: { colorBgContainer, borderRadiusLG },
    } = theme.useToken();

    return (
        <Layout style={{ minHeight: '100vh', backgroundColor: '#f4f7fe' }}> 
            {/* for header */}
            <Header className='!bg-[#0B132B] !h-auto py-3 px-4 md:px-12 shadow-xl sticky top-0 z-50 border-b-[3px] border-[#FF735C] flex items-center justify-center md:justify-between transition-all duration-300'>
                <div className='flex items-center gap-3'>
                    {/* Modern Glassmorphism Icon Box */}
                    <div className='w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center shadow-inner border border-white/20 backdrop-blur-md'>
                        <span className='text-2xl'>💸</span>
                    </div>
                    
                    {/* Unique Typography: Finance is bold, Tracker is light */}
                    <h1 className='text-white text-xl md:text-2xl font-black tracking-widest m-0 uppercase drop-shadow-lg'>
                        Finance<span className='text-[#FF735C] font-light'>Tracker</span>
                    </h1>
                </div>

                {/* Tagline jo sirf badi screens par nazar aayegi */}
                <div className='hidden md:block'>
                     <span className='text-gray-400 text-sm italic tracking-wide'>Manage your wealth smartly</span>
                </div>

            </Header>
            <Content style={{
                margin: '24px 16px',
                padding: '24px',
                minHeight: '280px',
                background: colorBgContainer,
                borderRadius: borderRadiusLG,
            }}>
                {children}
            </Content>
            <Footer className='!bg-[#0B132B] !text-white flex flex-col items-center justify-center py-6 px-4 border-t-[3px] border-[#FF735C]'>
                
                <h2 className='text-[#FF735C] text-lg font-bold tracking-widest m-0 uppercase drop-shadow-md'>
                    Finance Tracker
                </h2>
                
                <p className='text-gray-400 text-sm mt-1 mb-3'>
                    Empowering your financial journey.
                </p>
                <div className='w-24 h-[2px] bg-gradient-to-r from-transparent via-[#FF735C] to-transparent mb-3'></div>
                
                <p className='text-gray-500 text-xs m-0'>
                    © {new Date().getFullYear()} All rights reserved. Designed for you.
                </p>

            </Footer>

        </Layout>
    )
}

export default Homelayout;