import Banar from "../../components/bannar/banar"
import Footer from "../../components/footer/footer"
import BasicExample from "../../components/nav/navbar"
import Mection from "../../components/section/section"
import MedSection from "../../components/section/SectionMed"
import ThirdSection from "../../components/section/thridSection"
import "./blod.css"
import React from "react"

export default function Blog(){
    return(
        <>
        <BasicExample />
        <Banar 
        name="Blogs Grid 3" path="Home" />
        <Mection />
        <MedSection />
        <ThirdSection />
        <Footer />

        
        </>
    )
}