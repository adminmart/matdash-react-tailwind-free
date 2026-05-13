import SidebarContent from "./Sidebaritems";
import NavItems from "./NavItems";
import React from "react";
import FullLogo from "../shared/logo/FullLogo";
import Upgrade from "./Upgrade";
import { ScrollArea } from "src/components/ui/scroll-area";
import NavCollapse from "./NavCollapse";

const MobileSidebar = () => {
  return (
    <div className="flex flex-col h-full bg-white dark:bg-darkgray">
      <div className="px-5 py-4 pb-7 flex items-center sidebarlogo">
        <FullLogo />
      </div>
      <ScrollArea className="flex-1 px-5 mt-2">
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
      <div className="px-5 pb-6 mt-auto">
        <Upgrade />
      </div>
    </div>
  );
};

export default MobileSidebar;
