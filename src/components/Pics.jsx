import React from 'react'
import './Pics.css'

import img1 from '../assets/PicsSection/1.jpg'
import img2 from '../assets/PicsSection/2.jpg'
import img3 from '../assets/PicsSection/3.jpg'
import img4 from '../assets/PicsSection/4.jpg'
import img5 from '../assets/PicsSection/5.jpg'
import img6 from '../assets/PicsSection/6.jpg'
import img7 from '../assets/PicsSection/7.jpg'
import img8 from '../assets/PicsSection/8.jpg'
import img10 from '../assets/PicsSection/10.jpg'

const Pics = () => {
  return (
    <section className='pics-section position-absolute start-0 end-0 top-100 py-100' >
        <div className="container">
            <div className="row">
                <div className="col-4">
                    <h1 className='fw-bolder' style={{fontSize: '46px'}}>We love taking pic's!</h1>
                    <p>Create amam ipsum dolor sit amet, Beautiful nature, and rare feathers!.</p>
                </div>
                <div className='col-8' >
                    <div className='images ' >
                        <div className="row">
                            <div className="col-4 p-0">
                                <div className='inner-image'>
                                 <img src={img1}  alt="" />
                                </div>
                            </div>
                            <div className="col-4 p-0">
                                <div className='inner-image'>
                                 <img src={img2}  alt="" />
                                </div>
                            </div>
                            <div className="col-4 p-0">
                                <div className='inner-image'>
                                 <img src={img3}   alt="" />
                                </div>
                            </div>
                        </div>
                        <div className="row">
                            <div className="col-4 p-0">
                                <div className='inner-image'>
                                 <img src={img4}  alt="" />
                                </div>
                            </div> 
                            <div className="col-4 p-0">
                                <div className='inner-image'>
                                 <img src={img5}  alt="" />
                                </div>
                            </div>
                            <div className="col-4 p-0">
                                <div className='inner-image'>
                                 <img src={img6}  alt="" />
                                </div>
                            </div>
                        </div>
                         <div className="row">
                            <div className="col-4 p-0">
                                <div className='inner-image'>
                                 <img src={img7}  alt="" />
                                </div>
                            </div> 
                            <div className="col-4 p-0">
                                <div className='inner-image'>
                                 <img src={img8}  alt="" />
                                </div>
                            </div>
                            <div className="col-4 p-0">
                                <div className='inner-image'>
                                 <img src={img10}  alt="" />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
        
    </section>
  )
}

export default Pics
