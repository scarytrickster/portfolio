export function AgentArtwork({ dots }: { dots: string }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 370" fill="none" className="agent-artwork" aria-hidden="true">
    <defs><pattern id={dots} width="6" height="6" patternUnits="userSpaceOnUse"><circle cx="1.5" cy="1.5" r="1" fill="#000"/></pattern></defs>
    <path d="M77 338h329" stroke="#fff" strokeWidth="9" strokeLinecap="round"/><path d="M77 338h329" stroke="#000" strokeWidth="3" strokeLinecap="round"/>
    <path d="M170 332c45-13 145-13 194 0v5H170z" fill={`url(#${dots})`}/>
    <g stroke="#fff" strokeWidth="13"><path d="M116 67v36m-18-18h36M391 103v28m-14-14h28M414 215v21m-11-10h22"/><circle cx="151" cy="48" r="5"/></g>
    <g fill="var(--lime)" stroke="#000" strokeWidth="3" strokeLinejoin="round"><path d="M116 61l4 18 19 6-19 5-4 18-5-18-18-5 18-6zM391 100l4 13 13 4-13 4-4 14-4-14-13-4 13-4zM414 212l4 10 10 4-10 4-4 10-4-10-10-4 10-4z"/><circle cx="151" cy="48" r="5"/><circle cx="382" cy="161" r="4"/></g>
    <path d="M218 315l-6 14h-32q-16 0-16-12 0-10 15-12l19-4 5-27m81 34 10 19h30q17 0 17-12 0-11-17-13l-19-4-10-29M301 237c50 25 68 8 58-13" stroke="#fff" strokeWidth="21" strokeLinecap="round"/>
    <path className="agent-wave" d="M196 236c-51 22-73-3-73-49" stroke="#fff" strokeWidth="21" strokeLinecap="round"/>
    <g fill="var(--white)" stroke="#000" strokeLinecap="round" strokeLinejoin="round" strokeWidth="6">
    <path d="M208 273c0 22-8 35-24 36-15 1-22 7-20 14 2 9 17 12 38 11 17-1 23-7 26-21l8-36z"/>
    <path d="M269 275l13 40c4 13 11 19 29 19 20 0 33-5 33-14 0-7-9-11-23-11-15 0-22-15-25-38z"/>
    <path className="agent-wave" d="M195 232c-28 13-50 10-65-13-7-11-8-20-10-34" fill="none" strokeWidth="13"/><path d="M300 234c23 14 54 21 63 1 4-10-1-16-9-23" fill="none" strokeWidth="13"/>
    <path d="M188 229q8-11 27-13h65q20 2 24 18l-8 48q-3 14-20 16h-57q-19 0-23-15z"/>
    <path d="M212 219v-21h61v21z"/>
    <g className="agent-antenna"><path d="M242 83l-8-38" fill="none" stroke="#fff" strokeWidth="12"/><path d="M242 83l-8-38" fill="none"/><circle cx="232" cy="37" r="10"/></g>
    <path d="M151 175q-19-2-19-20t19-21m181-5q26-2 26 20t-22 23"/>
    <path d="M152 104q1-22 27-24l125-5q31-1 33 22l4 76q2 30-27 33l-132 4q-29-1-31-26z" stroke="#fff" strokeWidth="13"/>
    <path d="M152 104q1-22 27-24l125-5q31-1 33 22l4 76q2 30-27 33l-132 4q-29-1-31-26z" fill="var(--white)"/>
    <path d="M173 111q1-13 19-14l96-4q24-1 26 15l3 55q1 21-19 22l-105 3q-17 0-18-17z" fill="#000"/>
    <path d="M321 112v39m-1 13v4" strokeWidth="3"/>
    <g className="agent-wave"><path d="M125 192c-12 0-23-8-29-20l-9-16q-4-8 2-11 6-3 11 4l7 9-5-24q-2-8 5-10 7-1 9 8l5 19 2-21q1-8 8-7 6 1 6 9l-1 25q8-12 14-7 6 5-1 16l-6 12q-5 13-18 14z"/>
    <path d="M113 169q9-9 18 0m-23-63-4-9m-11 19-8-5" strokeWidth="3"/></g>
    <path d="M349 220q-10-1-15-12-4-9 3-13 6-2 10 6-1-12 6-12 6 0 7 10 5-6 10-3 6 4 1 14-7 14-22 10z"/>
    <path d="M216 248h62v29h-62z" fill="var(--black)" strokeWidth="4"/>
    </g>
    <g className="agent-eye"><ellipse fill="#fff" cx="216" cy="133" rx="11" ry="15"/><ellipse className="agent-pupil" fill="#000" cx="220" cy="131" rx="5" ry="7"/></g>
    <g className="agent-eye"><ellipse fill="#fff" cx="271" cy="130" rx="11" ry="15"/><ellipse className="agent-pupil" fill="#000" cx="275" cy="128" rx="5" ry="7"/></g>
    <path className="agent-smile" d="M228 156q16 18 33-2" stroke="#fff" strokeWidth="5" strokeLinecap="round"/>
    <path className="agent-grin" d="M227 153q17 8 35-2-12 30-35 2Z" fill="#fff"/>
    <path d="M231 255l8 7-8 7m14 0h13" stroke="var(--lime)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
    <g fill="#000"><circle cx="201" cy="197" r="2.5"/><circle cx="210" cy="197" r="2.5"/><circle cx="219" cy="197" r="2.5"/></g>
    <path d="M180 314l17 1m115 2 17-2m-121-73h-5m84 0h5" stroke="#000" strokeWidth="3" strokeLinecap="round"/>
    </svg>
  );
}
