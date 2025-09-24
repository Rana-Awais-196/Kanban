class kanbanBoard{
    constructor(){
        this.task = {
            todo: [],
            doing: [],
            done: []
        } 
        this.taskIdCounter = 1
        this.draggedTask = null
        this.init()
    }
    init(){
        this.loadTasks()
        this.setupEventListener()
        this.setupDragAndDrop()
        this.updateTaskCount()
    }
    setupEventListener(){
        document.getElementById("todo-add")
        .addEventListener("click",()=>this.draggedTask("todo"))
    }
}