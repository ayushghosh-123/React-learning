import Leftcontener from './Leftcontener'
import RightContener from './RightContener'

const PageOne = () => {
  return (
    <div className='
        h-screen
        py-8
        m-10                  
        px-4 md:px-18 
        flex        
        flex-col 
        md:flex-row 
        justify-between 
        items-center 
        min-h-screen         
        md:min-h-[90vh]
    '>
        <Leftcontener/> 
        <RightContener/>
    </div>
  )
}

export default PageOne