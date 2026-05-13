import SidebarContent from "./Sidebaritems";
import NavItems from "./NavItems";
import React from "react";
import FullLogo from "../shared/logo/FullLogo";
import Upgrade from "./Upgrade";
import NavCollapse from "./NavCollapse";
import { ScrollArea } from "src/components/ui/scroll-area";

const SidebarLayout = () => {
  return (
    <>
      <aside
        className="fixed top-[72px] left-0 z-40 w-64 h-[calc(100vh-72px)] transition-transform -translate-x-full xl:translate-x-0 border-e border-ld bg-white dark:bg-darkgray xl:block hidden"
        aria-label="Sidebar"
      >
        <div className="px-6 py-4 flex items-center sidebarlogo">
          <FullLogo />
        </div>
        <ScrollArea className="h-[calc(100vh-294px)] px-5 mt-2">
            <div className="sidebar-nav hide-menu flex flex-col gap-2">
              {SidebarContent &&
                SidebarContent?.map((item, index) => (
                  <div className="caption" key={item.heading}>
                    <React.Fragment key={index}>
                      <h5 className="text-link dark:text-white/70 caption font-semibold leading-6 tracking-widest text-xs pb-2 uppercase">
                        {item.heading}
                      </h5>
                      {item.children?.map((child, index) => (
                        <React.Fragment key={child.id && index}>
                          {child.children ? (
                            <div className="collpase-items">
                              <NavCollapse item={child} />
                            </div>
                          ) : (
                            <NavItems item={child} />
                          )}
                        </React.Fragment>
                      ))}
                    </React.Fragment>
                  </div>
                ))}
            </div>
        </ScrollArea>
        <div className="px-5 mt-auto">
          <Upgrade />
        </div>
      </aside>
    </>
  );
};

export default SidebarLayout;
