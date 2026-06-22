import HeroSection from "./HeroSection"
import NavBar from "./Navbar"
import HowItWorkSection from './HowItWorksSection'
export default function LandingPage(){
    return(
        <div className="bg-paperpro">
            <NavBar></NavBar>
            <HeroSection></HeroSection>
            <HowItWorkSection></HowItWorkSection>
        </div>
        
    )
}