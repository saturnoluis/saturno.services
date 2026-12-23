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
								id='glass-distortion'
								x='0%'
								y='0%'
								width='100%'
								height='100%'
							>
								<feTurbulence
									type='fractalNoise'
									baseFrequency='0.003 0.003'
									numOctaves='1'
									seed='50'
									result='noise'
								/>
								<feGaussianBlur
									in='noise'
									stdDeviation='2'
									result='blurred'
								/>
								<feDisplacementMap
									in='SourceGraphic'
									in2='blurred'
									scale='85'
									xChannelSelector='R'
									yChannelSelector='G'
									result='displaced'
								/>
								<feGaussianBlur in='displaced' stdDeviation='8' />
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
