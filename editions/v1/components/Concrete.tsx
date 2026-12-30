export default function Concrete() {
  return (
    <figure className="material structureStudy">
      <svg
        viewBox="0 0 600 380"
        role="img"
        aria-label="Illustrative construction sequence showing footings, columns, beams and a floor slab"
      >
        <defs>
          <pattern
            id="studyGrid"
            width="30"
            height="30"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M30 0H0V30"
              fill="none"
              stroke="#c6d7da"
              strokeWidth=".6"
            />
          </pattern>
        </defs>
        <path fill="#dfebec" d="M0 0H600V380H0z" />
        <path fill="url(#studyGrid)" d="M0 0H600V380H0z" />
        <g
          transform="translate(65 38)"
          stroke="#314d5b"
          strokeLinejoin="round"
          strokeWidth="1.5"
        >
          <path d="M20 244 230 314 455 198 246 130Z" fill="#c4d0cc" />
          <g className="studyColumns" fill="#abc0c2">
            {[
              [65, 135],
              [195, 179],
              [365, 91],
              [235, 47],
            ].map(([x, y]) => (
              <g key={x}>
                <path
                  d={`M${x - 14} ${y + 96}l26 9 21-11-26-9z`}
                  fill="#78959a"
                />
                <path d={`M${x} ${y}v104l14 5V5z`} fill="none" stroke="none" />
                <path d={`M${x} ${y}l14 5v104l-14-5z`} />
                <path
                  d={`M${x + 14} ${y + 5}l12-6v104l-12 6z`}
                  fill="#6f919b"
                />
                <path d={`M${x} ${y}l12-6 14 5-12 6z`} fill="#e1e9e7" />
              </g>
            ))}
          </g>
          <g className="studyBeams">
            <path d="M59 126 236 35 397 89 214 185Z" fill="#557b89" />
            <path d="M59 126v17l155 52 183-96V89L214 185Z" fill="#345966" />
            <path d="m88 126 149-77 130 43-153 78Z" fill="#dfebec" />
          </g>
          <g className="studySlab">
            <path d="M45 110 235 12 417 73 222 176Z" fill="#e6e8d8" />
            <path d="M45 110v12l177 59 195-102v-6L222 176Z" fill="#a9b6af" />
            <path
              d="m80 110 155-80 148 49M115 121l155-80m-115 93 155-80m-112 94 155-80"
              fill="none"
              stroke="#a6b4aa"
            />
          </g>
        </g>
        <text
          x="28"
          y="35"
          fill="#345966"
          fontSize="12"
          fontFamily="sans-serif"
          letterSpacing="2"
        >
          FROM FOUNDATION TO FRAME
        </text>
      </svg>
      <figcaption>Structural assembly. Illustration</figcaption>
    </figure>
  );
}
