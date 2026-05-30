import AboutImg from '../assets/about.png'
export default function About(){
    return(
        <section className='flex flex-col md:flex-row bg-secondary px-5'>
            <div className='py-5 md:w-1/2'>
                <img src={AboutImg}/>
            </div>
            <div className='md:w-1/2 flex justify-center'>
            <div className='flex flex-col justify-center'>
                <h1 className='text-5xl font-bold text-white border-b-4 mb-5 w-[220px]' >
                    About Me
                </h1>
                <p className='text-xl text-white pb-4'>Hi, My name is Vickneshwari. I build beautiful websites with React and Tailwind css.</p>
                <p  className='text-xl text-white pb-4'>I am proficient in Frontend skills like React js, Redux, Redux Toolkit, JavaScript, Tailwindcss, Sass and many more.</p>
                <p  className='text-xl text-white pb-4'>In Backend, I know Node js and Python.</p>

            </div>
                
            </div>
        </section>
    )
}