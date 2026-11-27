import HeroImg from "../assets/images/heroImg.webp";

function HeroSection() {
    
    return (

        <div className="relative">
            <img className="w-max absolute " src={HeroImg} alt="Main Image" />
            <div className="absolute text-white text-center top-[75%] left-[32%]  text-nowrap ">
                <h3 className="text-[20px] tracking-[5px] p-[5px] font-thin">FOR BIG FRIDAY :</h3>
                <h2 className="text-5xl tracking-[3px] mb-[20px]">30% OFF EVERYTHING</h2>
                <div className="">
                    <a className="px-[20px] py-[10px] text-[15px] font-semibold tracking-[4px] underline" href=""> SHOP WOMAN</a>
                    <a className="px-[20px] py-[10px] text-[15px] font-semibold tracking-[4px] underline" href="">SHOP MAN</a>
                </div>
            </div>
        </div>
    )
}
export default HeroSection;