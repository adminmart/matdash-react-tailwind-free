import { useState, useEffect } from "react";
import { Icon } from "@iconify/react";
import Profile from "./Profile";
import Notification from "./notification";
import MobileSidebar from "../sidebar/MobileSidebar";
import { Link } from "react-router";
import { Sheet, SheetContent, SheetTrigger, SheetTitle, SheetDescription } from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";

const Header = () => {
  const [isSticky, setIsSticky] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsSticky(true);
      } else {
        setIsSticky(false);
      }
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <>
      <header
        className={`sticky top-0 z-[5] ${isSticky
          ? "bg-white dark:bg-dark shadow-md"
          : "bg-white dark:bg-darkgray"
          } transition-all duration-300`}
      >
        <nav className="flex items-center justify-between py-4 sm:px-30 px-4">
          <div className="flex gap-3 items-center justify-between w-full">
            <div className="flex gap-2 items-center">
              {/* Mobile Toggle with Sheet */}
              <Sheet>
                <SheetTrigger render={
                  <span className="h-10 w-10 flex text-black dark:text-white text-opacity-65 xl:hidden hover:text-primary hover:bg-lightprimary rounded-full justify-center items-center cursor-pointer" />
                }>
                  <Icon icon="solar:hamburger-menu-line-duotone" height={21} />
                </SheetTrigger>
                <SheetContent side="left" className="p-0 w-64 border-none">
                  <SheetTitle className="sr-only">Menu</SheetTitle>
                  <SheetDescription className="sr-only">Navigation Menu</SheetDescription>
                  <MobileSidebar />
                </SheetContent>
              </Sheet>
              
              <Notification />
            </div>

            <div className="flex gap-4 items-center">
              <Button variant="default" size="lg" className="hidden sm:flex rounded-md" nativeButton={false} render={
                <Link target="_blank" to="https://adminmart.com/product/matdash-tailwind-react-admin-template/?ref=56#product-demo-section" />
              }>
                Check Pro Template
              </Button>
              <Profile />
            </div>
          </div>
        </nav>
      </header>
    </>
  );
};

export default Header;
