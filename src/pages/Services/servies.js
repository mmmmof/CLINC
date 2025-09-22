import Banar from "../../components/bannar/banar";
import Footer from "../../components/footer/footer";
import BasicExample from "../../components/nav/navbar";
import Mection from "../../components/section/section";
import MidServises from "./midServices";


export default function Servises(){
return(
    <>
    <BasicExample />
    <Banar name="Services" path="Home" />
        <MidServises />
    <Mection />
    <Footer />
    </>
)

}