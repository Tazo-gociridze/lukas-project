import { Button } from 'antd';
import HomeMainSectionCarousel from '../../components/home-main-section/carousel-section';
import HomeMainSectionText from '../../components/home-main-section/text-section';

const HomeMainSection = () => {
  return (

    <>
      <section className="transition-* h-[150vh] bg-main-background-2 bg-cover bg-fixed bg-center bg-no-repeat duration-500 lg:h-[100vh] dark:bg-main-background-1">
        <div className="flex h-full w-full items-center justify-center bg-[#5234353f] transition-colors duration-500 dark:bg-[#000000b9]">
          <div className="grid grid-cols-1 items-center gap-x-10 gap-y-16 lg:grid-cols-2 xl:gap-x-56">
            <HomeMainSectionText />
            <HomeMainSectionCarousel />
          </div>
        </div>
      </section>
      <section className='w-full bg-white flex flex-col items-center justify-center px-48'>
        <div className='mt-20 w-full'>
          <h2 className='text-3xl'>
            Our services
          </h2>
          <div className='w-full *:h-60 *:bg-[#eeeef8] grid grid-cols-5 gap-x-7 mt-5'>
            <div></div>
            <div></div>
            <div></div>
            <div></div>
            <div></div>
          </div>
        </div>

        <div className='mt-20 w-full'>
          <h2 className='text-3xl'>
            Keep the memories lose the drama
          </h2>
          <div className='w-full *:h-60 *:bg-[#eeeef8] grid grid-cols-3 gap-x-7 mt-5'>
            <div></div>
            <div></div>
            <div></div>
          </div>
        </div>

        <div className='my-20 w-full'>
          <div className='w-full bg-[#eeeef8] h-[700px] rounded-xl flex justify-center items-center'>
            <div className='flex flex-col justify-center items-center'>
              <h2 className='text-3xl font-bold'>Join Early Access</h2>
              <p className='mt-5'>Help us build a better way to plan trips with friends</p>
              <Button className='mt-5'>Sign up</Button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default HomeMainSection;
