//enum--> set of constant values
type Role= "admin" | "user";
// function addblog(role:string):string
// {
//     if(role=="user"){
// return "not authorize"
//     }
//     //blog add
//     return "blog addded"
// }
function addblog(role:Role):string
{
    if(role=="user"){
return "not authorize"
    }
    //blog add
    return "blog added"
}
let message=addblog("admin");
let message2=addblog("user");
//addblog("asdf");
//enum
// enum Role{
//     user,admin
// }
enum Role2{
    user=12,
    admin
}
console.log(Role2.user)
console.log(Role2.admin)
function addblog2(role:Role2):string
{
    if(role==Role2.user){
return "not authorize"
    }
    //blog add
    return "blog addded"
}
addblog2(Role2.user);
addblog2(Role2.admin);