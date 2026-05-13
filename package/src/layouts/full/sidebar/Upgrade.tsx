import { Button } from "@/components/ui/button";
import UpgradePlan from "/src/assets/images/backgrounds/upgrade.png";
import { Link } from "react-router";
const Upgrade = () => {
  return (
    <>
      <div className="mt-2 relative">
        <div className="bg-lightprimary py-4 px-5 rounded-xl ">
          <div className="grid grid-cols-12">
            <div className="col-span-7">
              <h6 className="text-base text-dark">
                Check Pro Version
              </h6>
              <Button variant="default" nativeButton={false} size={"lg"} className="mt-3 rounded-xl h-10 px-8" render={
                <Link target="_blank" to="https://adminmart.com/product/matdash-tailwind-react-admin-template/?ref=56#product-demo-section" />
              }>
                Check
              </Button>
            </div>
            <img src={UpgradePlan} alt="upgrade" className="absolute h-24 w-24 inset-e-0 -right-5" />
          </div>
        </div>
      </div>
    </>
  );
};

export default Upgrade;
