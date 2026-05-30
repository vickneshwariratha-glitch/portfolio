import HeroImg from '../assets/hero.png'

import { AiOutlineTwitter } from "react-icons/ai";
import { AiOutlineFacebook } from "react-icons/ai";
import { AiOutlineLinkedin } from "react-icons/ai";
export default function Hero(){
 return(
    <section className='flex  flex-col md:flex-row px-5 py-32 bg-primary justify-center'>
      <div className='md:w-1/2 flex flex-col'>
          <h1 className='text-white text-4xl'>Hi, <br/>I'm Vickneshwari
        <p className='text-2xl'>Im a Full Stack Developer</p>
        </h1>
        <div  className='flex py-10'>
            <a href="#" className='pr-5 hover:text-white'><AiOutlineTwitter size={40}/></a>
            <a href="#" className='pr-5 hover:text-white'  ><AiOutlineFacebook size={40}/></a>
            
            <a href="#" className='pr-5 hover:text-white'><AiOutlineLinkedin size={40}/></a>
            
            
        </div>
      </div>
        <img src={HeroImg} className='md:w-1/3'/>
    </section>
 )   
}

