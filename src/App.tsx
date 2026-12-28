import { lazy, Suspense, useState } from 'react';
import { BrowserRouter, Outlet, Route, Routes } from 'react-router';
import Desktop from '@/components/Desktop';
import Footer from '@/components/Footer';
import MainMenu from '@/components/MainMenu';
import Taskbar from '@/components/Taskbar';
import AboutMeView from '@/views/AboutMeView';
import ContactView from '@/views/ContactView';
import HomeView from '@/views/HomeView';
import NotFoundView from '@/views/NotFoundView';
import PortfolioView from '@/views/PortfolioView';
import ServicesView from '@/views/ServicesView';
import WallpaperEditorView from '@/views/WallpaperEditorView';
import { DesktopModeProvider } from '@/state/DesktopMode';
import { I18nProvider } from '@/state/I18n';
import { ThemeProvider } from '@/state/Theme';
import { WallpaperProvider } from '@/state/Wallpaper';
import './App.css';

const MagicWindowView = lazy(() => import('@/views/MagicWindowView'));

function DesktopLayout() {
	const [menuOpen, setMenuOpen] = useState(false);

	return (
		<Desktop>
			<Taskbar
				menuOpen={menuOpen}
				onMenuClick={() => setMenuOpen((open) => !open)}
			/>
			<Outlet />
			<Footer />
			<MainMenu open={menuOpen} onClose={() => setMenuOpen(false)} />
		</Desktop>
	);
}

const LENS_MAP_HREF = `data:image/svg+xml,${encodeURIComponent(
	`<svg xmlns='http://www.w3.org/2000/svg' width='470' height='268' viewBox='0 0 470 268'>
	<filter id='b'><feGaussianBlur stdDeviation='14'/></filter>
	<linearGradient id='x'><stop stop-color='black'/><stop offset='1' stop-color='red'/></linearGradient>
	<linearGradient id='y' x2='0' y2='1'><stop stop-color='black'/><stop offset='1' stop-color='blue'/></linearGradient>
	<rect width='470' height='268' fill='url(#x)'/>
	<rect width='470' height='268' fill='url(#y)' style='mix-blend-mode: screen'/>
	<rect x='26' y='26' width='418' height='216' fill='#800080' filter='url(#b)'/>
</svg>`,
)}`;

function App() {
	return (
		<I18nProvider>
			<ThemeProvider>
				<WallpaperProvider>
					<DesktopModeProvider>
						<svg
							className='App__filters'
							aria-hidden='true'
							focusable='false'
						>
							<filter
								id='lens'
								x='0'
								y='0'
								width='100%'
								height='100%'
								colorInterpolationFilters='sRGB'
							>
								<feImage
									href={LENS_MAP_HREF}
									result='map'
									width='100%'
									height='100%'
									preserveAspectRatio='none'
								/>
								<feDisplacementMap
									in='SourceGraphic'
									in2='map'
									scale='16'
									xChannelSelector='R'
									yChannelSelector='B'
								/>
							</filter>
						</svg>
						<div className='App'>
							<BrowserRouter>
								<Routes>
									<Route element={<DesktopLayout />}>
										<Route index element={<HomeView />} />
										<Route
											path='about-me'
											element={<AboutMeView />}
										/>
										<Route
											path='wallpaper-editor'
											element={<WallpaperEditorView />}
										/>
										<Route
											path='magic-window'
											element={
												<Suspense fallback={null}>
													<MagicWindowView />
												</Suspense>
											}
										/>
										<Route
											path='contact'
											element={<ContactView />}
										/>
										<Route
											path='services'
											element={<ServicesView />}
										/>
										<Route
											path='portfolio'
											element={<PortfolioView />}
										/>
										<Route
											path='*'
											element={<NotFoundView />}
										/>
									</Route>
								</Routes>
							</BrowserRouter>
						</div>
					</DesktopModeProvider>
				</WallpaperProvider>
			</ThemeProvider>
		</I18nProvider>
	);
}

export default App;
