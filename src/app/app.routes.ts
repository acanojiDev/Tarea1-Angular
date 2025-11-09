import { Routes } from '@angular/router';
import { MainScreen } from './screens/main-screen/main-screen';
import { DetailsScreen } from './screens/details-screen/details-screen';

export const routes: Routes = [
	{
		path: "",
		component: MainScreen
	},
	{
		path:"details",
		component:DetailsScreen
	}
];
