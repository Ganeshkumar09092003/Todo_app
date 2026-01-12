import Task from "../models/taskModels.js";
import moment from 'moment-timezone'

const newTask = async(req, res) => {
    try {
        const {title, description, due_date, labels} = req.body;

        if(!title || !description){
            return res.status(400).json({message: "Title and Description not found"})
        }

        let isDueDate;
        if(due_date){
            isDueDate = moment.tz(due_date, "Asia/Kolkata").toDate();
        }

        const newTask = await Task.create({title, description, due_date: isDueDate, labels});

        res.status(201).json({
            success: true,
            message: "Task created successfully",
            task: newTask
        })
    } catch (error) {
        console.error(error.message);
        res.status(400).json({
            success: false,
            message: "Failed to create a task"
        })
    }
}

const getTasks = async (req, res) => {
    console.log(req.query);
    try {
        const {page, sort_by, sort_type, status, limit = 10, labels} = req.query;
        let options = {};
        let query = {};

        if(sort_by && ["added_on", "due_date"].includes(sort_by)){
            const sortOptions = {};
            sortOptions[sort_by] = sort_type === "desc" ? -1 : 1;
            options.sort = sortOptions;
        }

        if(status && status.length > 0){
            const statusItems = JSON.parse(status)
            query.status = {$in: statusItems}
        }

        if(labels && labels.length > 0){
            const labelItems = JSON.parse(labels)
            query.labels = {$in: labelItems}
        }

        if(page){
            options.limit = parseInt(limit);
            
            options.skip = (parseInt(page) - 1) * parseInt(limit);
        }

        const tasks = await Task.find(query, null, options)
        res.status(200).json({
            success: true,
            tasks
        })


    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        })
    }
}

const getLabels = async (req, res) => {
    try {
        const labels = await Task.distinct("labels")
        res.status(200).json({
            success: true,
            labels
        })
    } catch (error) {
        console.error("Failed to fetch the labels")
        res.status(500).json({
            success: false,
            message: error.message
        })
    }
}

const updateLabels = async (req, res) => {
    try {
        const {id} = req.params;
        const labels = req.body;

        if(!id || !labels || !Array.isArray(labels)){
            return res.status(404).json({
                success: false,
                message: "Invalid Input data"
            })
        }
        const task = await Task.findById(id);
        if(!task){
            return res.status(404).json({
                success: false,
                message: "No Task Found"
            })
        }
        task.labels = labels;
        const updatedTask = await task.save();
        res.status(200).json({
            success: true,
            task: updatedTask
        })
    } catch (error) {
        console.error("Failed to Update Labels");
        res.status(500).json({
            success: false,
            message: error.message
        })
        
    }
}

const updateStatus = async (req, res) => {
    try {
        const {id} = req.params;
        const {status} = req.body;

        if(!id || !status){
            return res.status(400).json({
                success: false,
                message: "Invalid Input"
            })
        }
        
        if(!["Open","In-Progress","Completed"].includes(status)){
            return res.status(400).json({
                success: false,
                message: "Invalid Status Value"
            })
        }
        const task = await Task.findById(id);
        if(!task){
            return res.status(400).json({
                success: false,
                message: "No Task Found"
            })
        }
        task.status = status;
        const updatedTask = await task.save();
        res.status(200).json({
            success: true,
            task: updatedTask
        })
    } catch (error) {
        console.error("Failed to change the status");
        
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
}

const updateTask = async(req, res) => {
    try {
        console.log("UPDATE BODY:", req.body);
        const {id} = req.params;

        const { title, description, due_date } = req.body;

        if(!id){
            return res.status(404).json({
                success: false,
                message: "Task id not Matches"
            })
        }
        
        const task = await Task.findById(id);

        if(!task){
            return res.status(404).json({
                success: false,
                message: "Task not found"
            })
        }

        if(title) task.title = title
        if(due_date) task.due_date = due_date
        if(!due_date) task.due_date = null
        if(description) task.description = description

        const updatedTask = await task.save()
        
        res.status(200).json({
            success: true,
            task: updatedTask,
            message: "task updated successfully"
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
        
}

const deleteTask = async (req, res) => {
    try {
        const {id} = req.params;

        if(!id){
            return res.status(404).json({
                message: "Task id not Matches"
            })
        }
        await Task.findByIdAndDelete(id);

        res.status(200).json({
            success: true,
            message: "Task deleted successfully",
        });

    } catch (error) {
        console.error(error.message);
        res.status(500).json({
            success: false,
            message: "Failed to delete task",
        });
    }
}

export {newTask, getTasks, getLabels, updateLabels, updateStatus, updateTask, deleteTask};