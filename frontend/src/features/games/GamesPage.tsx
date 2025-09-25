import { Container, Grid } from '@mui/material';
import {useAppSelector} from '../../store/store';
 import NavBar from './NavBar';
export default function GamesPage() {
  const { games } = useAppSelector((state) => state.games);
 
  return <>
  <NavBar />
  <h1>GamePage</h1>
  <p>List of games will go here</p>
  <Grid container spacing={2}>  {
    games && games.map(game =>(
      <Grid key={game._id} sx={{padding:2, border:"2px solid black", "&:hover":{backgroundColor:"lightgray"}}}>
        <h1>{game.name ? game.name : "Title"} </h1>
      </Grid>
    ))
  }
  </Grid>

  </>;
}