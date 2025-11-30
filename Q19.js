class InvalidMemberID extends Error{
    constructor(msg){
        super(msg);
        this.name ="InvalidMemberID";
    }
}
function issueBook(memberId){
    try{
       if(memberId === ""){
        throw new InvalidMemberID("Member Id cannot be empty");
       }
    }
    catch(err){
        console.log(err.name + ": " + err.message);
    }
}
issueBook("");