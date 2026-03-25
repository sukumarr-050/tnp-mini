function Leaderboard({users}){

return(

<div>

<h2>Top Learners</h2>

{users.map((u,i)=>(
<div key={i}>
{i+1}. {u.name} - {u.points}
</div>
))}

</div>

)

}