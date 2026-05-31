import ProgressCircle from "../components/ProgressCircle";

function Blocker() {
  return (
    <div className='Blocker' style={{
        display: 'flex', 
        flexDirection: 'column', 
        alignItems: 'center', 
        width: '100%',
        gap: '20px'
    }}>

      <h2 className='Blocker-header'>Blocker</h2>

      <ProgressCircle progress={25} />
    </div>
  );
}





export default Blocker;