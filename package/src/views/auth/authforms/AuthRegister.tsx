import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { useNavigate } from "react-router";


const AuthRegister = () => {
  const navigate = useNavigate();
  const handleSubmit = (event:React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    console.log(event);
     navigate("/");
  }
  return (
    <>
      <form onSubmit={handleSubmit} >
        <div className="mb-4">
          <div className="mb-2 block">
            <Label htmlFor="name">Name</Label>
          </div>
          <Input
            id="name"
            type="text"
            required
            className="form-control form-rounded-xl"
            placeholder="Enter your name"
          />
        </div>
        <div className="mb-4">
          <div className="mb-2 block">
            <Label htmlFor="emadd">Email Address</Label>
          </div>
          <Input
            id="emadd"
            type="email"
            required
            className="form-control form-rounded-xl"
            placeholder="Enter your email"
          />
        </div>
        <div className="mb-6">
          <div className="mb-2 block">
            <Label htmlFor="userpwd">Password</Label>
          </div>
          <Input
            id="userpwd"
            type="password"
            required
            className="form-control form-rounded-xl"
            placeholder="Enter your password"
          />
        </div> 
        <Button type="submit" className="w-full bg-primary text-white rounded-xl h-10">Sign Up</Button> 
        
      </form>
    </>
  )
}

export default AuthRegister

