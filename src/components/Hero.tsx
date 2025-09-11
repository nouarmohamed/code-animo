import { useNavigate } from 'react-router-dom';
import TrustedBy from './TrustedBy'
import { Button } from './ui/button'

const Hero = () => {
    const navigate = useNavigate();
  return (
    <section className='mt-40 font-Poppins text-dark-700'>
        <h1 className="text-center text-6xl font-bold">
            Bring your code{" "}
            <span
                className="gradient-purple bg-clip-text text-transparent"
            >
                to life
            </span>{" "}
            with{" "}
            <span
                className="gradient-aqua bg-clip-text text-transparent"
            >
                CodeAnimo!
            </span>
        </h1>
        <div className='mt-20'>
            <div className='flex flex-col gap-10'>
                <h2 className='text-3xl font-semibold max-w-md'>Instantly create stunning videos or GIFs of your code being typed out, perfect for tutorials, presentations, and social media sharing.</h2>
                <div className='flex gap-5'>
                    <Button className='text-xl min-h-12 min-w-40' onClick={() => navigate("/editor")}>Try for Free</Button>
                    <Button className='text-xl min-h-12 min-w-40' variant={'outline'} onClick={() => navigate("/editor")}>Discover Features</Button>
                </div>
            </div>
            <div></div>
        </div>
        <TrustedBy/>
    </section>
  )
}

export default Hero