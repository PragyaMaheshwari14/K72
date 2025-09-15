import Video from '../components/home/Video'
import HomeHeroText from '../components/home/HomeHeroText'
import HomeBottomtext from '../components/home/HomeBottomtext'

const Home = () => {
  return (
    <div className='text-white'>
        <div className='h-screen w-screen fixed'>
            <Video/>
        </div>
        <div className='h-screen w-screen relative pb-5 overflow-hidden flex flex-col justify-between'>
            <HomeHeroText/>
            <HomeBottomtext/>
        </div>
    </div>
  )
}

export default Home