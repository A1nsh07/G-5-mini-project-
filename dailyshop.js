var bd = require('body-parser')
var ed = bd.urlencoded({extended:false});
var my = require('mysql');


var con = my.createConnection({
host:'127.0.0.1',
user:'root',
password:'',
database:'project'
});
con.connect(function(err)
{
if(err) throw err;
console.log("Connected to database")
});
var multer = require('multer');

const st = multer.diskStorage({
  destination: function (req, file, cb) {

    cb(null, 'dailyshop/uploads/');
  },
  filename: function (req, file, cb) {
    
    cb(null, file.originalname);
  }
});

var express=require('express');
var app=express();
app.use(express.static('dailyshop'));
app.use(express.static('dailyshop/css'));
app.use(express.static('dailyshop/js'));
app.use(express.static('dailyshop/img'));
app.use(express.static('dailyshop/fonts'));
app.use(express.static('dailyshop/scss'));
app.use(express.static('admin'));
app.use(express.static('admin/assets'));
app.use(express.static('admin/assets/css'));
app.use(express.static('admin/assets/icon'));
app.use(express.static('admin/assets/img'));
app.use(express.static('admin/assets/js'));
app.use(express.static('dailyshop/uploads'));
app.set('view engine','ejs');
var session=require('express-session');
app.use(session({
    secret: "#1234!222",
    saveUninitialized: true,
    resave: true
}));

app.use(function(req, res, next) {
    res.locals.aname = req.session.aname;
    res.locals.aemail = req.session.aemail;
    res.locals.uname=req.session.uname;
    res.locals.uemail=req.session.uemail;

    next();
  });
app.get("/",function(req,res)
{
var q="select * from addproducts";
con.query(q,function(err,result){
    res.render("index",{data:result});

})
});

app.get("/index",function(req,res){
res.redirect("/");
})
app.get("/register",function(req,res)
{
res.sendFile("./dailyshop/register.html",{root:__dirname});
});

app.post("/RegResponse",ed,function(req,res)
{
var UName = req.body.UName;
var Email = req.body.Email;
var Password = req.body.Pass;

var q = "insert into users values('"+UName+"','"+Email+"','"+Password+"')";
con.query(q,function(err,result){
if (err) throw err;
res.send("You are Successfuly Registered");
});
});

app.post("/LoginResponse",ed,function(req,res)
{
var LogEmail = req.body.LogEmail;
var LogPassword = req.body.LogPass;
var ls = "Email = " + LogEmail + "Password = " + LogPassword;
res.send(ls);
});

app.post("/ContactResponse",ed,function(req,res)
{
var ConName = req.body.ConName;
var ConEmail = req.body.ConEmail;
var ConPhone = req.body.ConPhone;
var Message = req.body.ConMessage;

var q = "insert into contact values('"+ConName+"','"+ConEmail+"','"+ConPhone+"','"+Message+"')";
con.query(q,function(err,result){
if (err) throw err;
res.send("Our team will contact in a few minutes.");
});
});

app.post("/loginprocess",ed,function(req,res)
{
var LoEmail = req.body.LoEmail;
var LoPass = req.body.LoPass;
console.log(LoEmail);
console.log(LoPass);
var q = "select * from users where email = '"+LoEmail+"'";

con.query(q,function(err,result){
if (err) throw err;
console.log(result);
var Length = result.length;
if(Length>0)
{
    var pwd = result[0].password;
    if(LoPass == pwd){
        req.session.uname=result[0].name;
        req.session.uemail=LoEmail;
        res.sendFile("./dailyshop/index.html",{root:__dirname});
    }
    else
    res.send("Invalid Password");
}
else
{res.send("Email not exists");}
});
});

app.get("/contact",function(req,res)
{
res.sendFile("./dailyshop/contact.html",{root:__dirname});
});

app.get("/account",function(req,res)
{
res.sendFile("./dailyshop/acount.html",{root:__dirname});
});

app.get("/product",function(req,res)
{
res.sendFile("./dailyshop/product.html",{root:__dirname});
});

app.get("/admin",function(req,res)
{
res.sendFile("./dailyshop/adminLogin.html",{root:__dirname});
});
app.post("/AdminLogin",ed,function(req,res)
{
var AdminEmail = req.body.AdminEmail;
var AdminPass = req.body.AdminPass;
var Admin = "Email = " + AdminEmail + "Password = " + AdminPass;

var add = "select * from admin where email = '"+AdminEmail+"'";
con.query(add,function(err,result){
if (err) throw err;
console.log(result);
var Length = result.length;
if(Length>0)
{
    var pass = result[0].Password;
    if(AdminPass == pass)
    {
        req.session.aname=result[0].Name;
        req.session.aemail=AdminEmail;
        
        res.render("adminHome",{aname:result[0].Name, aemail:AdminEmail});
    }
    else
    res.send("Invalid Password");
}
else
{res.send("Email not exists");}
});
});

app.get("/viewusers",function(req,res){
    if(req.session.aname==null)
    {
        res.redirect("admin");

    }
    else
    {
    var q = "select * from users";
    con.query(q,function(err,result){
        if(err) throw err;
        res.render("viewusers",{data:result});
    });
}
});

app.get("/viewcontact",function(req,res){
    if (req.session.aname==null) {
        res.redirect("admin")
    }
    else{
    var q = "select * from contact";
    con.query(q,function(err,result){
        if(err) throw err;
        res.render("viewcontact",{data:result});
    });
}
});

app.get("/deluser",function(req,res){
    if(req.session.aname==null){
        res.redirect("admin");
    }
    else{
    var a = req.query.em;
    var q = "delete from users where email='"+a+"'";
    con.query(q,function(err,result){
        res.redirect("viewusers");  
    });
}
});

app.get("/delcontact",function(req,res){
    if(req.session.aname==null){
        res.redirect("admin");
    }
    else{
    var c = req.query.con;
    var q = "delete from contact where email='"+c+"'";
    con.query(q,function(err,result){
        res.redirect("viewcontact");  
    });
}
});

app.get("/addproducts",function(req,res)
{
    if (req.session.aname==null) {
        res.redirect("admin")
    }
    else{
    res.render("addproducts");
    }
});

const upload = multer({ storage: st,
    limits: { fileSize: 10 * 1024 * 1024 }
 });

app.post("/productresponse",upload.single('productImage'),ed,function(req,res)
{
    if(req.session.aname==null){
        res.redirect("admin");
    }
    else{
var productCategory = req.body.productCategory;
var productId = req.body.productId;
var productName = req.body.productName;
var productQuantity = req.body.productQuantity;
var productPrice = req.body.productPrice;
var productDescription = req.body.productDescription;
var productImage = req.file.filename;

var q = "insert into addproducts values('"+productCategory+"','"+productId+"','"+productName+"',"+productQuantity+","+productPrice+",'"+productDescription+"','"+productImage+"')";
con.query(q,function(err,result){
if (err) throw err;
res.redirect("addproducts");
});
    }
});

app.get("/viewproducts",function(req,res){
    if (req.session.aname==null) {
        res.redirect("admin")
    }
    else{
    var q = "select * from addproducts";
    con.query(q,function(err,result){
        if(err) throw err;
        res.render("viewproducts",{data:result});
    });
}
});

app.get("/delproduct",function(req,res){
    if(req.session.aname){
        res.redirect("admin");
    }
    else{
   var d = req.query.con;
   var q = "delete from addproducts where productId = '"+d+"'";
   con.query(q,function(err,result){
    res.redirect("viewproducts");
   });
}
});

app.get("/editproduct",function(req,res){ 
     if (req.session.aname==null) {
    res.redirect("admin")
}
else{
    var edit = req.query.con;
    console.log(edit);
    var q = "select * from addproducts where productId = '"+edit+"'";
    con.query(q,function(err,result){
        res.render("editproduct",{data:result});
    });
}
});

app.post("/updateproducts",upload.single('productImage'),ed,function(req,res)
{
    if(req.session.aname==null){
        res.redirect("admin");
    }
    else{
var productCategory = req.body.productCategory;
var productId = req.body.productId;
var productName = req.body.productName;
var productQuantity = req.body.productQuantity;
var productPrice = req.body.productPrice;
var productDescription = req.body.productDescription;
if(req.files)
{
var productImage = req.file.filename;

var q = "update addproducts set productCategory='"+productCategory+"',productName= '"+productName+"',productQuantity= "+productQuantity+",productPrice= "+productPrice+",productDescription= '"+productDescription+"', pimage = '"+productImage+"' where productId = '"+productId+"'";
}
else
{
    var q = "update addproducts set productCategory='"+productCategory+"',productName= '"+productName+"',productQuantity= "+productQuantity+",productPrice= "+productPrice+",productDescription= '"+productDescription+"' where productId = '"+productId+"'";
}
con.query(q,function(err,result){
if (err) throw err;
res.redirect("viewproducts");
});
    }
});

app.get("/vieworders",function(req,res){
    if (req.session.aname==null) {
        res.redirect("admin")
    }
    else{
    var q = "select * from orders";
    con.query(q,function(err,result){
        if(err) throw err;
        res.render("vieworders",{data:result});
    });
}
});

app.get("/products",function(req,res){  
var product = "select * from addproducts";
con.query(product,function(err,result){
    if(err) throw err;
    res.render("products",{data:result});
});
});

app.get("/addtocart",function(req,res){
   
        var username = req.session.uname;
        var useremail = req.session.uemail;
        var productid = req.query.productid;
        var productname = req.query.productname;
        var productprice = req.query.productprice;
        var category = req.query.category;
        var pimage = req.query.pimage;

        var qt = "select * from addtocart where productid = '"+productid+"' and useremail = '"+useremail+"'";
        con.query(qt,function(err,result){
            if(result.length==0){

                var addtocart = "insert into addtocart(username,useremail,productid,productname,productprice,category,pimage)values('"+username+"','"+useremail+"','"+productid+"','"+productname+"',"+productprice+",'"+category+"','"+pimage+"')";

                con.query(addtocart,function(err,result){
                    if(err) throw err;
                    res.redirect("products");
                });
            }
            else{
                res.redirect("cart");
            }
        });
});

app.get("/cart",function(req,res){
    var useremail = req.session.uemail;
    var check = "select * from addtocart where useremail = '"+useremail+"'";
    con.query(check,function(err,result){
        if(err) throw err;
        res.render("cart",{data:result});
    });
});

app.get("/delitemcart",function(req,res){
    
   var d = req.query.sno;
   var q = "delete from addtocart where sno = '"+d+"'";
   con.query(q,function(err,result){
    res.redirect("cart");
   });

});

app.get("/shipping",function(req,res){
    var useremail = req.session.uemail;
    var check = "select * from addtocart where useremail = '"+useremail+"'";
    con.query(check,function(err,result){
        if(err) throw err;
        res.render("shipping",{data:result});
    });
});

app.post("/finalorder",ed,function(req,res){
var pn=req.body.pn;
var username = req.session.uname;
var useremail = req.session.uemail;
var fullname = req.body.fullname;
var address = req.body.address;
var city = req.body.city;
var zipcode = req.body.zipcode;
var phone = req.body.phone;
var totalprice = req.body.ftotal;
console.log(pn);
console.log(fullname,address,city,zipcode,phone,totalprice);

var orders = "insert into orders(uname,uemail,productname,address,city,zip,phonenumber,amount)values('"+username+"','"+useremail+"','"+pn+"','"+address+"','"+city+"','"+zipcode+"','"+phone+"',"+totalprice+")";

con.query(orders,function(err,result){
    if(err) throw err;
    res.redirect("products");
});
});

app.get("/myorders", function (req, res) {
    if (!req.session.uemail) {
        return res.sendFile("./dailyshop/index.html",{root:__dirname});
    }

    var useremail = req.session.uemail;
    
    var ordersQuery = "SELECT * FROM orders WHERE uemail = ?";
    var cartQuery = "SELECT * FROM addtocart WHERE useremail = ?";

    con.query(ordersQuery, [useremail], function (err, ordersResult) {
        if (err) {
            console.error("Error fetching orders:", err);
            return res.status(500).send("Internal Server Error");
        }

        con.query(cartQuery, [useremail], function (err, cartResult) {
            if (err) {
                console.error("Error fetching cart items:", err);
                return res.status(500).send("Internal Server Error");
            }

            res.render("myorders", {
                orders: ordersResult,
                cartItems: cartResult
            });
        });
    });
});

app.listen(7000,function(){
console.log("Project started on port number 7000");
});