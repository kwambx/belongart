import Nav from"./Nav";
import Footer from "./Footer"
function Layout({children,cartCount}) {
  
return(
<div className="flex flex-col min-h-screen ">
    <Nav cartCount={cartCount} />
    <main className="flex-1">
        {children}
    </main>
    <Footer/>
</div>
    )
}
export default Layout