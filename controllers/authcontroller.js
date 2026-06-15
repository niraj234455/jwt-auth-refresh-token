    const User = require("../models/User");
    const bcrypt = require("bcryptjs");
    const jwt = require("jsonwebtoken");

    //Register

    exports.register = async (req, res) => {
        try{
            const {name , email, password} = req.body;
            
            const userExists = await User.findOne({email});

            if(userExists){
                return res.status(400).json({
                    message: "User already exists",

                });
            }

            
            const hashedPassword = await bcrypt.hash(password, 10)
            
            const user = await User.create({
                name,
                email,
                password: hashedPassword,

            });
            res.status(201).json({
                massage: "User Registered",
                user,

            });
        } catch (err){
            res.status(500).json({ error: err.message})
        }

    }

    //Login

    exports.login = async (req, res) => {

        try{
            const {email,password}  =req.body;

            const user = await User.findOne({email})
            if(!user){
            return res.status(404).json({
            message: "User not found",

            });
        }
            const match = await bcrypt.compare(
                password,
                user.password
            );
            
            if(!match) {
                return res.status(400).json({
                    message:"Invalid Credentials"
                });
            }

            const accessToken = jwt.sign(
                { id: user._id },
                process.env.REFRESH_SECRET,
                {expiresIn:"7d"}
            );

            user.refreshToken = refreshToken;
            await user.save();

            res.json({
                accessToken,
                refreshToken,
            });




        }catch(err){ 
            
            res.status(500).json({ error: err.message});

        }

        }

           //Refresh Token

          exports.refreshToken = async (req, res) => {
           const { refreshToken } = req.body;


           if(!refreshToken) {
            return res.status(401).json({
                message:" Refresh Token Required"
            });

           }

           try{

              const decode = jwt.verify(
                refreshToken,
                process.env.REFRESH_SECRET
              );

              const user = await User.findById(decoded.id);
              
              if(!user || user.refreshToken !== refreshToken) {
                return res.status(403).json({
                    message: "Invalid Refresh Token",
                });
              }

              const newAccessToken = jwt.sign(
                { id: user._id },
                process.env.ACCESS_SECRET,
                { expiresIn: "1m" }

              );

              res.json({
                accessToken: newAccessToken,
              });



           }catch(err){

          res.status(403).json({
            message: "Token Invalid"
          });

           }

           }
