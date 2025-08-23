// DOM \\
 
// access the element //

// 1 acces by id - getElementById();
//let newmsg = document.getElementById("msg");


// 2 acces by class - getElementByClassName();
//let msg= document.getElementsByClassName("Msg");


// 3 acces by Tag - getElementsTagName();
//let h = document.getElementsByTagName("h1");

//  changing the element and their property  //

// 1 acces for changing the inner text - inner.Text;
//1 - element.innerHTML
//2 - element.innerText


// 2 acces for changing the attribut;
//set.Attribute


// Adding and deleting property //

// 1 access for create a new element;
// const newbtn = document.createElement("h1");

// 2 access for deleting child ;
//element.removeChild();

// 3 access for append child ;
// element.appendChild();

// 4 access for replace child;
// element.replaceChild(new,old);

// 5 access for write out of stream;
//document.write();


// adding event listiner ;
// first access element then apply;
 //element.addEventlistiner();

 // removing event listiner ;
 // first access element then apply;
 //element.removeEventlistiner("event name",element);

 // how to get the attributres
// example of attribute = name ,class ,id; 
 // first access the element id , class:
 //.getattribute("#for id"),(".class");
 
 // if you wants to set new value of attributes they show undefine in console but you go to the inspector of inspect were they change:
// .SetAttribute("attribute name","new value of you wants put");

// without using css file you can also change the style of your html through js:
// element.style;


// node = div , section ,footer, header;
// another way to add in the starting of your node, append -(some thing add at the end of the node (inside)) , prepend - (add at the starting of the node (inside))
//node.append()
//node.prepend() 


// same as append,prepend but this function is works add something "before" of the node & "afterr" the node 
//node.before();
//node.after();


// appendchild means create a textnode through js and create a element and insert a textnode inside him and created element will also insterted into thee inside of  another node
// node.appendchild()


// we can easly remove the parent child for using removechild first we access the parent of the child and the access the target child 
// node.removechild()


//Replace child means we can change the old element form new element;
//replacechild(newElement , old Element)=> 
//example 
// {const newEle = document.createElement("li");
// const newtext = document.createTextNode("panjab");
// newEle.appendChild(newtext);

// const list  = document.getElementById("list");
// const oldEle = list.children[1];

// list.replaceChild(newEle , oldEle);}



// we can also link css code through js for using classList and using this also remove 
//classList.add()
//classList.remove()



// Classes & Objects \\
// when we store more information just like a organization we store hole staff info so we use classes 
// we use object to console and rename to the object in the class;
//class nameofclass{}
//let objectname = new nameofclass(); // writing "new" is compulsory;
// if you want to rename your object so use;
// objectname.name of the objectname in the class("");

// constructor is the class in which you are a something so they print first when the code run;
// for example ->
// class Madhav{
//     constructor(){
//          this.name = 'cars';
//     }
//     rest(){
//         console.log("stop");
//     }
// }

//inheritance in which we give the properties & methods of the parensts to passing the child;
// for example ->
// class player{
//     constructor(){
//         console.log("Madhav");
//     }
//     play(){
//         console.log("run");
//     }
//     rest(){
//         console.log("stop");
//     }
// }

// class child extends player{
//     break(){
//         console.log("5 min breaks");
//         }
//     }
// let play = new child();
// console.log(play);

// let a =prompt("enter the first num");
// let  b =prompt("enter the sec num");
// let c  = parseInt(a) + parseInt(b);

// try{
//     console.log(c);
// }
// catch(err){
//     console.log("not excution");
// }
    