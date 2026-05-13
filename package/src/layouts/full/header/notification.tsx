import { Badge } from "@/components/ui/badge";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Icon } from "@iconify/react";
import { Link } from "react-router";

const Notifications = [
    {
        id:1,
        title:"Item1",
    },
    {
        id:2,
        title:"Item2",
    },
]

const Notification = () => {
    return (
        <div className="relative group/menu">
            <DropdownMenu>
                <DropdownMenuTrigger render={
                    <span
                        className="h-10 w-10 hover:text-primary group-hover/menu:bg-lightprimary group-hover/menu:text-primary hover:bg-lightprimary rounded-full flex justify-center items-center cursor-pointer relative"
                        aria-label="Notifications"
                    />
                }>
                    <>
                        <Icon icon="solar:bell-linear" height={20} />
                        <Badge className="h-2 w-2 rounded-full absolute right-2 top-2 bg-primary p-0" />
                    </>
                </DropdownMenuTrigger>
                <DropdownMenuContent className="w-[150px] rounded-sm" align="start">
                    {
                        Notifications.map((item) => (
                            <DropdownMenuItem key={item.id} render={
                                <Link to="#" className="px-3 py-2 flex items-center bg-hover group/link w-full gap-3 text-dark hover:bg-gray-100 cursor-pointer" />
                            }>
                                {item?.title}
                            </DropdownMenuItem>
                        ))
                    }
                </DropdownMenuContent>
            </DropdownMenu>
        </div>
    );
};

export default Notification;
