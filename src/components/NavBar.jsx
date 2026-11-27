import logo from '../assets/lama-logo.png';
import NavLinks from './NavLinks';
import searchSvg from '../assets/Svgs/search.svg'
import favouriteSvg from '../assets/Svgs/favourite.svg'
import accountSvg from '../assets/Svgs/account.svg'
import cartSvg from '../assets/Svgs/cart.svg'


function NavBar() {

  return (
    <div className="flex items-center justify-center py-[15px]">
      <div className="cursor-pointer">
        <img className="w-[115px] " href="#" src={logo} alt="Logo"/>
      </div>
      <div className='flex pl-[5px] mr-[35px]'>
        <NavLinks link="WOMAN"/>
        <NavLinks link="MAN"/>
        <NavLinks link="SHOES"/>
        <NavLinks link="ACCESSORIES"/>
        <NavLinks link="FRAGRANCE & LIVING"/>
        <NavLinks link="BANANA ROAD"/>
        <NavLinks link="E-GIFT CARD"/>
        <NavLinks link="CLEARANCE"/>
      </div>
      <div className='flex items-center'>
        <div className='p-[7px] cursor-pointer'>
          <img src={searchSvg} alt="" />
        </div>
        <div className='p-[7px] cursor-pointer'>
          <img src={favouriteSvg} alt="" />
        </div>
        <div className='p-[7px] cursor-pointer'>
          <img src={accountSvg} alt="" />
        </div>
        <div className='p-[8px] cursor-pointer'>
          <img src={cartSvg} alt="" />
        </div>
      </div>
    </div>

  )
}

export default NavBar;