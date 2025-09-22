//import React, { Fragment } from "react";

import"./home.css";
import BasicExample from '../../components/nav/navbar';
import Footer from '../../components/footer/footer';
import Mection from '../../components/section/section';
import Action from '../../components/section2/section2';
import Header from "../../components/header/header";

export default function Home (){
    return(
        <>
            <BasicExample />
            <Header/>
            <Action />
            <Mection />
            <Footer />
            </>
    )

}