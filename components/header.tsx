
import Link from 'next/link';


const Header = () => {
 return (
   <header className="fixed top-0 left-0 w-full z-50 bg-[#4e342e] text-soft-brown py-4 sticky top-0">
     <nav className="container mx-auto flex justify-between items-center">
       <Link href="/" className="text-2xl font-bold">
         Nicole
       </Link>
       <ul className="flex space-x-4">
         <li>
           <Link href="/" className="hover:text-white">
             Home
           </Link>
         </li>
         <li>
           <Link href="/portofolio" className="hover:text-white">
             Portfolio
           </Link>
         </li>
         <li>
           <Link href="/blog" className="hover:text-white">
             Blog
           </Link>
         </li>
       </ul>
     </nav>
   </header>
 );
};


export default Header;

