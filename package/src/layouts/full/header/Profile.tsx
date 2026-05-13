import { Icon } from "@iconify/react";
import user1 from "/src/assets/images/profile/user-1.jpg";
import { Link } from "react-router";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";

const Profile = () => {
  return (
    <div className="relative group/menu">
      <DropdownMenu>
        <DropdownMenuTrigger render={
          <span className="h-10 w-10 hover:text-primary hover:bg-lightprimary rounded-full flex justify-center items-center cursor-pointer group-hover/menu:bg-lightprimary group-hover/menu:text-primary" />
        }>
            <img
              src={user1}
              alt="logo"
              height="35"
              width="35"
              className="rounded-full"
            />
        </DropdownMenuTrigger>
        <DropdownMenuContent className="w-44 rounded-sm" align="end">
          <DropdownMenuItem render={
            <Link
              to="#"
              className="px-3 py-3 flex items-center bg-hover group/link w-full gap-3 text-dark cursor-pointer"
            />
          }>
              <Icon icon="solar:user-circle-outline" height={20} />
              My Profile
          </DropdownMenuItem>
          <DropdownMenuItem render={
            <Link
              to="#"
              className="px-3 py-3 flex items-center bg-hover group/link w-full gap-3 text-dark cursor-pointer"
            />
          }>
              <Icon icon="solar:letter-linear" height={20} />
              My Account
          </DropdownMenuItem>
          <DropdownMenuItem render={
            <Link
              to="#"
              className="px-3 py-3 flex items-center bg-hover group/link w-full gap-3 text-dark cursor-pointer"
            />
          }>
              <Icon icon="solar:checklist-linear" height={20} />
              My Task
          </DropdownMenuItem>
          <div className="p-3 pt-0">
            <Button variant="outline" size="sm" nativeButton={false} className="w-full mt-2 border border-primary text-primary bg-transparent hover:bg-lightprimary hover:text-primary" render={
              <Link to="/auth/login" />
            }>
              Logout
            </Button>
          </div>
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  );
};

export default Profile;
