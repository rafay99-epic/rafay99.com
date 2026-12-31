import { LuArrowLeft, LuHouse, LuRefreshCw } from "react-icons/lu";

function ServerErrorPage() {
	return (
		<div className="flex items-center justify-center p-6">
			<div className="w-full max-w-2xl text-center">
				<div className="rounded-3xl border border-border-primary/30 bg-bg-secondary/40 p-8 backdrop-blur-xl md:p-12">
					<div className="mb-8">
						<div className="relative">
							<div className="absolute inset-0 rounded-2xl bg-linear-to-r from-error/20 to-warning/20 blur-2xl"></div>

							<div className="relative rounded-2xl border border-border-primary/40 bg-bg-primary/80 p-8 font-mono">
								<div className="flex items-center justify-center gap-4 text-4xl font-bold md:text-5xl lg:text-6xl">
									<span className="text-error">{"<"}</span>
									<span className="text-warning">500</span>
									<span className="text-warning">{"/>"}</span>
								</div>

								<div className="mt-4 text-sm text-text-secondary md:text-base">
									<span className="text-error">Error:</span>
									<span className="text-text-primary">
										{" "}
										Internal server error
									</span>
								</div>
							</div>
						</div>
					</div>

					<h1 className="mb-4 text-2xl font-bold md:text-3xl lg:text-4xl">
						<span className="bg-linear-to-r from-error via-warning to-error bg-clip-text text-transparent">
							Something Broke on Our End
						</span>
					</h1>

					<p className="mb-8 text-base leading-relaxed text-text-secondary md:text-lg lg:text-xl">
						The server ran into an unexpected error. Don't worry — it's not your
						fault. Try refreshing the page, or head back home while we sort
						things out.
					</p>

					<div className="flex flex-col justify-center gap-4 sm:flex-row">
						<button
							type="button"
							onClick={() => window.location.reload()}
							className="inline-flex items-center justify-center gap-2 rounded-xl bg-linear-to-r from-error to-warning px-8 py-4 font-semibold text-white shadow-lg shadow-error/25 transition duration-300 hover:-translate-y-0.5 hover:scale-105 hover:shadow-xl hover:shadow-error/30 active:scale-95"
						>
							<LuRefreshCw className="h-5 w-5" />
							<span>Try Again</span>
						</button>

						<a
							href="/"
							className="inline-flex items-center justify-center gap-2 rounded-xl border border-border-primary/40 bg-bg-primary/60 px-8 py-4 font-semibold text-text-secondary transition duration-300 hover:-translate-y-0.5 hover:scale-105 hover:border-error/40 hover:bg-bg-secondary/60 hover:text-text-primary active:scale-95"
						>
							<LuHouse className="h-5 w-5" />
							<span>Return to Home</span>
							<LuArrowLeft className="h-4 w-4" />
						</a>
					</div>

					<div className="mt-8 border-t border-border-primary/20 pt-6">
						<div className="flex items-center justify-center gap-4 text-sm text-text-muted">
							<div className="flex items-center gap-2">
								<div className="h-2 w-2 rounded-full bg-warning" />
								<span>500 Error</span>
							</div>
							<span>•</span>
							<span>Internal Server Error</span>
						</div>
					</div>
				</div>
			</div>
		</div>
	);
}

export default ServerErrorPage;
