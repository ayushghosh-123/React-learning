import Sectiontwo from "./component/section_2/Sectiontwo"
import SectionOne from "./component/sectrion_1/Sectionone"

const App = () => {
  return (
    <div className=" md:flex-col mb-10">
        <SectionOne/>
        <Sectiontwo/>
    </div>
  )
}

export default App