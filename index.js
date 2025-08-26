let title=document.getElementById('todoTitle');
let description=document.getElementById('todoDescription')
let date=document.getElementById('todoDate');
let button=document.getElementById('addTodo');
let errorSpan=document.getElementById('spanError');

let divTodoList=document.getElementById('todoList');

let todoNumber=1;

button.addEventListener('click',()=>{
    let todoTitle=title.value.trim();
    let todoDescription=description.value.trim();
    let todoDate=date.value;
    if(todoTitle=="" || todoDescription=="" || todoDate==""){
        errorSpan.textContent="Fields can't be empty, try again";
        errorSpan.style.display='block';
        setTimeout(() => {
            errorSpan.style.display='none';
        }, 2000);
        return;
    }

    // formatting date
    const dateObj = new Date(todoDate);
    const options = { day: "numeric", month: "long", year: "numeric" };
    todoDate = dateObj.toLocaleDateString("en-GB", options);

    let titleAndDate=document.createElement('div'); // title and date div
    titleAndDate.setAttribute('class','titleAndDate');
    let newTitle=document.createElement('h2'); // h2 title
    newTitle.textContent=todoTitle;
    let separator= document.createElement('p'); // separator between title and date
    separator.textContent='|';
    let newDate=document.createElement('p'); // date
    newDate.textContent=todoDate;
    titleAndDate.append(newTitle, separator, newDate);

    let newDescription=document.createElement('p'); // description
    newDescription.textContent=todoDescription;

    let titleAndDescription=document.createElement('div') // title and description
    titleAndDescription.setAttribute('class','titleAndDescription');
    titleAndDescription.append(titleAndDate, newDescription);
    
    let markAndDelete=document.createElement('div'); // mark and delete div
    markAndDelete.setAttribute('class','markAndDelete');
    let markTodo=document.createElement('button'); // mark button
    markTodo.textContent='Mark as done';
    markTodo.setAttribute('id',`mark${todoNumber}`)
    let deleteTodo=document.createElement('button'); // delete button
    deleteTodo.textContent='Delete'
    deleteTodo.setAttribute('id',`delete${todoNumber}`);
    markAndDelete.append(markTodo, deleteTodo);

    let finalTodo=document.createElement('div');
    finalTodo.setAttribute('class','finalTodo');
    finalTodo.append(titleAndDescription, markAndDelete);
    finalTodo.setAttribute('id',`todo${todoNumber}`);

    divTodoList.append(finalTodo);

    title.value='';
    description.value='';
    date.value='';
    ++todoNumber;
})

divTodoList.addEventListener('click',(e)=>{
    console.log(e.target.getAttribute('id'), e.currentTarget.getAttribute('id'));
    if(e.target.tagName=='BUTTON'){
        let id=e.target.getAttribute('id');
        if(id.includes('mark')){
            e.target.style.background=e.target.style.background=='green'?'':'green';
            e.target.style.color=e.target.style.color=='white'?'black':'white';
        } else {
            let divId=`todo${id.slice(6)}`;
            console.log(`div is: ${divId}`);
            let toDelete=document.getElementById(divId);
            divTodoList.removeChild(toDelete);
        }
    }
})


