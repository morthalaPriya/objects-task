let company={
    name:"paithacs",
    location:"mumbai",
    departments:{
        hr:{
            id:1,
            name:"Human Resources",
            description:"handle recritument"
        },
        it:{
            id:2,
            name:"information technology",
            description:"develop software applications"
        }
    }
};
for(let key in company){
    console.log(key);
    console.log(company[key]);
    console.log(key,company[key]);
    console.log(company?.departments?.hr);
    
}