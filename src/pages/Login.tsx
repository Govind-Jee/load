import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { User, Lock, RefreshCw } from "lucide-react";

const Login = () => {
  const navigate = useNavigate();
  const [netId, setNetId] = useState("");
  const [password, setPassword] = useState("");
  const [captcha, setCaptcha] = useState("");
  const [captchaText] = useState("gffC");

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    navigate("/dashboard");
  };

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <div className="bg-card rounded-lg shadow-lg max-w-3xl w-full overflow-hidden">
        <div className="flex items-center justify-center py-6">
          <div className="text-center">
            <div className="w-16 h-16 rounded-full bg-primary mx-auto flex items-center justify-center mb-2">
              <span className="text-primary-foreground text-xl font-bold">SRM</span>
            </div>
            <p className="text-xs text-muted-foreground">
              INSTITUTE OF SCIENCE & TECHNOLOGY
            </p>
            <p className="text-[10px] text-muted-foreground">
              Deemed to be University u/s 3 of UGC Act, 1956
            </p>
          </div>
        </div>

        <div className="flex flex-col md:flex-row gap-6 p-6 pt-0">
          {/* Left - Info */}
          <div className="flex-1 space-y-3">
            <p className="font-semibold text-foreground">Dear Student,</p>
            <p className="text-sm text-muted-foreground">
              Welcome to SRMIST STUDENT PORTAL.
            </p>
            <p className="text-sm text-muted-foreground">
              You can access student portal to know your academic and financial details etc.
            </p>
            <p className="text-sm text-muted-foreground">
              SRMIST students can login with NetID credentials. (i.e If your mail id is abcd@srmist.edu.in, your netid is abcd & password will be e-mail password)
            </p>
          </div>

          {/* Right - Login Form */}
          <div className="flex-1">
            <div className="bg-primary text-primary-foreground text-center py-2 rounded-t-md font-medium text-sm">
              Student Portal
            </div>
            <form onSubmit={handleLogin} className="border border-t-0 border-border rounded-b-md p-4 space-y-4">
              <div>
                <label className="text-xs text-muted-foreground block mb-1">
                  NetID (without '@srmist.edu.in')
                </label>
                <div className="flex items-center border border-input rounded-md overflow-hidden">
                  <span className="px-3 bg-muted text-muted-foreground">
                    <User size={16} />
                  </span>
                  <input
                    type="text"
                    placeholder="NetID"
                    value={netId}
                    onChange={(e) => setNetId(e.target.value)}
                    className="flex-1 px-3 py-2 text-sm bg-card outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs text-muted-foreground block mb-1">
                  Password
                </label>
                <div className="flex items-center border border-input rounded-md overflow-hidden">
                  <span className="px-3 bg-muted text-muted-foreground">
                    <Lock size={16} />
                  </span>
                  <input
                    type="password"
                    placeholder="Password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="flex-1 px-3 py-2 text-sm bg-card outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs text-muted-foreground block mb-1">
                  Captcha
                </label>
                <div className="flex items-center gap-2">
                  <div className="flex items-center border border-input rounded-md overflow-hidden flex-1">
                    <span className="px-3 bg-muted text-muted-foreground">
                      <RefreshCw size={16} />
                    </span>
                    <input
                      type="text"
                      placeholder="Captcha"
                      value={captcha}
                      onChange={(e) => setCaptcha(e.target.value)}
                      className="flex-1 px-3 py-2 text-sm bg-card outline-none"
                    />
                  </div>
                  <span className="text-primary font-bold text-lg tracking-widest select-none">{captchaText}</span>
                  <button type="button" className="text-muted-foreground hover:text-foreground">
                    <RefreshCw size={14} />
                  </button>
                </div>
              </div>

              <button
                type="submit"
                className="w-full bg-primary text-primary-foreground py-2 rounded-md font-medium text-sm hover:opacity-90 transition-opacity flex items-center justify-center gap-2"
              >
                <Lock size={14} />
                Login
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
