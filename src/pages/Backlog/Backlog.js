import Task from "../../components/Task/Task";
import useDataFetching from "../../hooks/useDataFetching";
import "./Backlog.css";
import tasksjson from "../../json/tasks.json"


function Backlog() {
    const [tasks] = useDataFetching(tasksjson);
    return (
        <div className="Backlog-wrapper">
            <h2>Backlog</h2>

            <div className="Tasks-wrapper">
                {tasks.map((task) => (
                    <Task
                        key={task.id}
                        title={task.title}
                        body={task.body}
                    />))}
            </div>
        </div>
    )
}
export default Backlog;

