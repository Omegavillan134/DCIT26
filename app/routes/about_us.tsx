export default function about_us() {
    const base = import.meta.env.BASE_URL;

    return (
        <div className="flex flex-1 items-center justify-center flex-col">
            <div className="w-1/2 flex items-center bg-slate-200 p-8 rounded-lg shadow-md">
                <div className="bg-white-300">
                    <h1 className="text-3xl font-bold mb-4">About Us</h1>
                    <p>We are a team of students that wish to have an easy and accessible way to review and test the student's knowledge.</p>
                    <p>Our team consists of 5 people and they are:</p>
                    <ul className="list-disc list-inside">
                      <li>Lotho, Augustine Vougn DG. - Leader/Frontend Developer</li>
                      <li>Pregonero, Kenneth - Lead Backend Developer</li>
                      <li>Leanne, Armea - UI/UX Designer</li>
                      <li>Quiza, Shamelle - Quality Assurance</li>
                      <li>Santos, Rome Joshua - Documentation Specialist</li>
                    </ul>
                </div>
            </div>
            <div className="overflow-hidden flex flex-row pt-5">
                <img src={`${base}pictures/me.jpg`} alt="Team Photo" className="figure ml-8 rounded-lg shadow-md" />
                <img src={`${base}pictures/Pregonero.jpg`} alt="Team Photo" className="figure ml-8 rounded-lg shadow-md" />
                <img src={`${base}pictures/martinez-armea.jpg`} alt="Team Photo" className="figure ml-8 rounded-lg shadow-md" />
                <img src={`${base}pictures/Quiza.jpg`} alt="Team Photo" className="figure ml-8 rounded-lg shadow-md" />
                <img src={`${base}pictures/SANTOS_ROME_DOCU.jpg`} alt="Team Photo" className="figure ml-8 rounded-lg shadow-md" />
            </div>
        </div>
    )
}
