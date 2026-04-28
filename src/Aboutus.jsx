import React from 'react'

function Aboutus() {
    // this used to make the card
    const featurecard = [
        {
            image: "https://img.freepik.com/premium-vector/blue-line-graph-rising-trend-growth-success-chart-business-data-increase-financial-progress_169479-5921.jpg",
            title: "Real TIme SUpport",
            content: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Labore, qui."
        },

        {
            image: "https://img.freepik.com/premium-vector/blue-line-graph-rising-trend-growth-success-chart-business-data-increase-financial-progress_169479-5921.jpg",
            title: "AI based solution ",
            content: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Labore, qui."
        },
        {
            image: "https://img.freepik.com/premium-vector/blue-line-graph-rising-trend-growth-success-chart-business-data-increase-financial-progress_169479-5921.jpg",
            title: "Advance dashboard",
            content: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Labore, qui."
        },
        {
            image: "https://static.vecteezy.com/system/resources/previews/015/742/223/original/trend-up-line-graph-growth-progress-detail-infographic-chart-diagram-suitable-for-business-data-and-market-analysis-line-graph-rising-up-and-grow-business-day-by-day-concept-free-vector.jpg",
            title: "high security",
            content: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Labore, qui."
        }
    ]
    return (
        <div>
            <div className='aboutwrapper'>
                <div className='textcontainer'>
                    <p className='textour'>
                        Our  <span className='vision'>Vison</span>
                    </p>
                    <p>Lorem, ipsum dolor sit amet consectetur adipisicing elit. Blanditiis possimus cum tempore. Blanditiis, eaque aut possimus quibusdam ratione praesentium voluptatibus delectus laboriosam, id debitis iusto cumque molestias animi eius nesciunt, reiciendis quasi rem labore pariatur autem ipsam nostrum. Rem maiores deleniti, suscipit harum illo adipisci porro, ex exercitationem ratione fuga enim non dolor ducimus dicta sed magnam commodi modi dolores iusto mollitia? Explicabo, voluptates mollitia ratione porro vitae voluptate ex non debitis culpa doloremque consequuntur laboriosam doloribus molestias facilis asperiores praesentium delectus magnam nisi eligendi nihil quam natus distinctio sequi illo. Blanditiis soluta rerum hic aperiam quibusdam, quod temporibus necessitatibus.</p>
                </div>
                <div className='imagecontainer'>

                    <img src='https://t3.ftcdn.net/jpg/04/54/40/96/360_F_454409639_SIsGJEefJK2MtCnlD7wyf1RgdWWTAUj3.jpg'
                        alt='shipimg'
                        height={200}
                        width={400}
                        style={{ borderRadius: "10px" }}
                    />

                </div>
            </div>
            <div className='aboutwrapper'>
                <div className='imagecontainer'>

                    <img src='https://cdn.prod.website-files.com/672cc09f620b9ada8401ca49/682610f81e947cfc526b575d_ship-vetting-services-opt.jpg'
                        alt='shipimg'
                        height={200}
                        width={400}
                        style={{ borderRadius: "10px" }}
                    />

                </div>
                <div className='textcontainer'>
                    <p className='textour'>
                        what   <span className='vision'>we Offer</span>
                    </p>
                    <p>Lorem, ipsum dolor sit amet consectetur adipisicing elit. Blanditiis possimus cum tempore. Blanditiis, eaque aut possimus quibusdam ratione praesentium voluptatibus delectus laboriosam, id debitis iusto cumque molestias animi eius nesciunt, reiciendis quasi rem labore pariatur autem ipsam nostrum. Rem maiores deleniti, suscipit harum illo adipisci porro, ex exercitationem ratione fuga enim non dolor ducimus dicta sed magnam commodi modi dolores iusto mollitia? Explicabo, voluptates mollitia ratione porro vitae voluptate ex non debitis culpa doloremque consequuntur laboriosam doloribus molestias facilis asperiores praesentium delectus magnam nisi eligendi nihil quam natus distinctio sequi illo. Blanditiis soluta rerum hic aperiam quibusdam, quod temporibus necessitatibus.</p>
                </div>

            </div>
            <div className="features">
                <p className="featurettitle"> Features </p> <br/>

                <div className="featureboxwrapper">
                {
                    featurecard.map((ele)=>
                        {
                        return(
                         <div className='Card'>
                            <img src={ele.image} alt='img' width={44} height={44}/>
                            <p className="cardtitle">{ele.title}</p>
                            <p className="cardcontent"> {ele.content}</p>
                            </div>
                        );
                    })
                }
                </div>
                  
            </div>
        </div>
    )
}

export default Aboutus
