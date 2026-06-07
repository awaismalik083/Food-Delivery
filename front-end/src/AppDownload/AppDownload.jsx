import React from 'react'
import './AppDownload.css'
import { assets } from '../assets/assets'
const AppDownload = () => {
    return (
        <div className='app-download' id='app-download'>
            <p className='text'>For Better Experience Download <br /> Tomota App</p>
            <div className="app-download-platforms">
                <img   src={assets.play_store} alt="" />
                <img className='left' src={assets.app_store} alt="" />
            </div>
        </div>
    )
}

export default AppDownload