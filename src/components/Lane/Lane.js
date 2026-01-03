import './Lane.css';
import Task from "../Task/Task";

function Lane({ title, tasks, onDragStart, onDragOver, laneId, onDrop }) {
  return (
    <div className='Lane-wrapper' onDragOver={onDragOver}
      onDrop={(e) => onDrop(e, laneId)}
    >
      <h2>{title}</h2>

      {
        tasks.map((task) => (
          <Task
            key={task.id}
            id={task.id}
            title={task.title}
            body={task.body}
            onDragStart={onDragStart}

          />
        ))
      }
    </div>
  );
}

export default Lane;
