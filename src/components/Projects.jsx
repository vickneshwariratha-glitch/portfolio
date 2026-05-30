import AariImg from '../assets/aariwebsite.png'
import ConstructionImg from '../assets/construction.png'
import MobileAccessoriesImg from '../assets/mobileaccessories.png'
import InventoryImg from '../assets/inventorymanagement.png'
export default function Projects(){
    return(
        <section className="flex flex-col px-5 py-20 justify-center bg-primary">
            <div className="w-1/2">
            <div className='flex justify-center '>
<h1 className='text-5xl font-bold text-white border-b-4 mb-5 w-[190px]'>Projects</h1>

            </div>
            </div>
            <div className="w-1/2">
            <div className='flex px-10 gap-5 py-3'>
                <img className='h-[250px]' src={AariImg}/>
                <img  className='h-[250px]' src={ConstructionImg}/>
                <img className='h-[250px]' src={MobileAccessoriesImg}/>
                <img className='h-[250px]' src={InventoryImg}/>

            </div>
            
            </div>
        </section>
    )
}
