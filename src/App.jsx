import { useState, useRef } from 'react'
import './App.css'
import ListEle from './components/ListEle'
import Card from './components/Card'
import img1 from './assets/image1.jpeg'
import img2 from './assets/image2.jpeg'
import img3 from './assets/image3.jpeg'
import ProgressBar from './components/ProgressBar'
function App() {
  const [step, setStep] = useState(1);
  const isScrolling = useRef(false);
  const [direction, setDirection] = useState("down");
function handleScroll(e) {
  if (isScrolling.current) return;
  if (e.deltaY > 0 && step === 3) return;
  if (e.deltaY < 0 && step === 1) return;
  isScrolling.current = true;
  if(e.deltaY>0){
    setDirection("down");
    setStep(prev => (prev === 3 ? 3 : prev + 1));
  }
  else{
    setDirection("up");
    setStep(prev => (prev === 1 ? 1 : prev - 1));
  }

  setTimeout(() => {
    isScrolling.current = false;
  }, 300);
}
  return (
    <>
      <div className='min-h-screen w-full flex flex-col overflow-hidden'>
        <div className='font-bold flex w-full justify-center'><h2 className='font-bold lg:text-5xl text-3xl  mb-6 p-2'>How To Join OKDriver</h2></div>
        <div className='grid grid-cols-1 lg:grid-cols-12 w-full gap-4 p-4 pt-0 lg:p-8 max-h-full overflow-hidden flex-1' onWheel={handleScroll}>
          <div className='lg:col-span-6 m-4 hidden lg:block'>
            <ol>
              <ListEle header="Select Your Role" content="select Individual Driver and press Continue" ind={1} curr={step} ></ListEle>
              <ListEle header="Login" content="Press Continue with Mobile Number" ind={2} curr={step}></ListEle>
              <ListEle header="Phone Number Verification" content="Enter Your Phone Number and Press send verification code" ind={3} curr={step}></ListEle>
            </ol>
          </div>
          <div className='lg:hidden flex items-center justify-center overflow-hidden'>
              <div className='flex flex-col items-center justify-center'>
                <ProgressBar step={step}></ProgressBar>
                <div className='flex flex-col items-center pr-4'>
                  <ListEle header="Select Your Role" content="select Individual Driver and press Continue" ind={1} curr={step} ></ListEle>
                  <ListEle header="Login" content="Press Continue with Mobile Number" ind={2} curr={step}></ListEle>
                  <ListEle header="Phone Number Verification" content="Enter Your Phone Number and Press send verification code" ind={3} curr={step}></ListEle>
                </div>
              </div>
          </div>
          <div className='lg:col-span-6 lg:m-4 relative overflow-hidden h-[50vh] lg:h-[500px]'>
            <Card image={img1} direction={direction} ind={1} curr={step}></Card>
            <Card image={img2} direction={direction} ind={2} curr={step}></Card>
            <Card image={img3} direction={direction} ind={3} curr={step}></Card>
          </div>
        </div>
      </div>
    </>
  )
}

export default App
