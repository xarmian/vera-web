<svg
	class="scene"
	viewBox="-600 0 2640 760"
	preserveAspectRatio="none"
	aria-hidden="true"
	xmlns="http://www.w3.org/2000/svg"
>
	<defs>
		<linearGradient id="sea" x2="0" y2="1">
			<stop stop-color="var(--shore)" />
			<stop offset=".36" stop-color="var(--water)" />
			<stop offset="1" stop-color="var(--deep)" />
		</linearGradient>
		<linearGradient id="sun" x2="0" y2="1">
			<stop stop-color="var(--sun)" />
			<stop offset="1" stop-color="var(--sun)" stop-opacity=".3" />
		</linearGradient>
		<radialGradient id="glow">
			<stop stop-color="var(--light)" stop-opacity=".95" />
			<stop offset=".46" stop-color="var(--light)" stop-opacity=".6" />
			<stop offset="1" stop-color="var(--light)" stop-opacity="0" />
		</radialGradient>
		<linearGradient id="jib" x1=".25" y1="0" x2=".82" y2=".96">
			<stop stop-color="#28edff" />
			<stop offset=".49" stop-color="#11b5f8" />
			<stop offset="1" stop-color="#1764ef" />
		</linearGradient>
		<linearGradient id="mainsail" x1=".1" y1=".1" x2=".84" y2=".94">
			<stop stop-color="#147aff" />
			<stop offset=".5" stop-color="#2745ed" />
			<stop offset="1" stop-color="#4920bd" />
		</linearGradient>
		<linearGradient id="fold" x1="0" y1="0" x2=".85" y2=".95">
			<stop stop-color="#1bc3ff" />
			<stop offset="1" stop-color="#2140dc" />
		</linearGradient>
		<linearGradient id="hull" x1="0" y1=".2" x2=".9" y2=".85">
			<stop stop-color="#142267" />
			<stop offset=".53" stop-color="#203491" />
			<stop offset="1" stop-color="#070e45" />
		</linearGradient>
		<path id="spark" d="M0-14Q1-1 12 0Q1 1 0 14Q-1 1-12 0Q-1-1 0-14" />
		<path id="gull" d="M-24-7Q-8-7 0 1Q7-11 23-13Q8-6 1 7Q-7-2-24-7" />
		<path id="cloud" d="M0 0l124-8 36-4 53-4 64-10 77-3-99 14 124-3-152 14 62 1-102 5z" />
		<path
			id="ripples"
			d="M0 0l127-3L93 0zM80 9l137-3-47 3zm-132 17 85-2 46 2zm207-8 93 1-122 2zm-42 22 175-4-72 4zM19 51l97-4-34 4zM293 6l71-3-12 3z"
		/>
	</defs>

	<ellipse cx="1140" cy="430" rx="570" ry="420" fill="url(#glow)" />
	<circle cx="1152" cy="416" r="151" fill="url(#sun)" />
	<g fill="var(--cloud)" opacity=".62">
		<use href="#cloud" transform="translate(1230 205) rotate(-5) scale(1.6 1.4)" />
		<use href="#cloud" transform="translate(1260 224) rotate(-5) scale(.85 .45)" />
		<use href="#cloud" transform="translate(640 329) rotate(2) scale(.86 .75)" />
		<use href="#cloud" transform="translate(698 341) rotate(2) scale(.49 .38)" />
		<use href="#cloud" transform="translate(1160 385) scale(1.5 .65)" />
		<use href="#cloud" transform="translate(-430 145) rotate(9) scale(1.3 .7)" />
	</g>
	<g fill="var(--bird)">
		<use href="#gull" transform="translate(790 237) rotate(-7) scale(.8)" />
		<use href="#gull" transform="translate(741 274) rotate(9) scale(.51)" />
		<use href="#gull" transform="translate(828 289) rotate(-9) scale(.4)" />
		<use href="#gull" transform="translate(1333 341) rotate(-5) scale(.55)" />
		<use href="#gull" transform="translate(1361 324) rotate(8) scale(.33)" />
	</g>
	<g class="hidden dark:block" fill="white">
		{#each Array(72).keys() as i (i)}
			<circle
				cx={(i * 431) % 1517}
				cy={12 + ((i * i * 79) % 418)}
				r={0.6 + (i % 3) * 0.4}
				opacity={0.26 + (i % 5) * 0.14}
			/>
		{/each}
	</g>

	<path
		fill="var(--haze)"
		d="M-600 371 0 496l42 22 65 9 38 17 152 22 159 11 57 6 75-40 33 1 49-16 30-1 59-25 35 6 42-28 68 22 69 3 97 35 84-47 77-16 39-26 27 1 54-23 29 1 60-27 68 6 85-54 74-2 403-92V616H-600Z"
	/>
	<path
		fill="var(--ridge)"
		d="M-600 435 0 523l71 26 53 3 87 17 52 3 97 14 93 5 70-6 83-18 49-1 61-14 75 10 28-6 98 25 118-8 64-23 64 4 92-48 47-8 51-23 47 3 74-29 97-13 96-19 91-33 262 31V616H-600Z"
	/>
	<path
		fill="var(--rock)"
		d="M-600 516-13 534l63 22 51 8 56 15 42 6 39 7 50 5 79 11h200l190-23 58 3 76-23 44 10 85 20 143-26 53-16 51-8 84-34 41-2 56-21 69-6 17-13 252-6 154 33V616H-600Z"
	/>
	<path
		fill="var(--cliff)"
		d="M-600 522-36 540l30 10 37 9 45 21 31 5 18 6 29 3 25 9 92 7H-600ZM1173 611l84-18 45-6 32-19 45-8 37-22 63-10 58-28 66-4 117-19 320 22v112Z"
	/>
	<path fill="url(#sea)" d="M-600 609H2040V760H-600Z" />
	<ellipse fill="url(#glow)" cx="1147" cy="613" rx="357" ry="144" opacity=".85" />
	<g fill="var(--deep)" opacity=".55">
		<path
			d="M-600 609H280l-147 6 65 2-212 8 77 4-461 15-202-5zm2640 0h-801l131 5-48 4 193 4-111 9 421 11 215-9Z"
		/>
		<use href="#ripples" x="0" y="626" />
		<use href="#ripples" x="400" y="616" />
		<use href="#ripples" x="1290" y="635" />
	</g>
	<g fill="var(--sun)" opacity=".8">
		<path d="m1014 609 240 1-185 5 213 2-200 6 124 2-49 3 117 7-282 4 85-10-37-3 21-6-153-5Z" />
		<use href="#ripples" x="1063" y="646" />
		<use href="#ripples" x="945" y="698" />
		<use href="#ripples" transform="translate(238 610) scale(1.52 .55)" />
	</g>
	<g fill="#1728aa" opacity=".45">
		<path
			d="m856 646 330-7-44 11 76 2-103 6 43 3-197 4 44-6-138-1 158-7zm98 25 215-2-74 6 45 3-175 1 47-5zm35 15 158-3-41 6 96 2-182 5 48-6-177 1z"
		/>
		<path
			fill="#2084fc"
			d="m910 701 275-3-71 8 116 5-195 5 52-6-155-4zm101 31 197-5-51 9-138 2 27-4z"
		/>
	</g>

	<g class="boat">
		<path
			stroke="var(--rigging)"
			stroke-width="1.4"
			fill="none"
			d="m879 625 120-478 204 440m-204-440 37 470"
		/>
		<path fill="#172880" d="m996 145 6 1 38 459-8 4z" />
		<path fill="url(#mainsail)" d="M992 174Q945 416 811 593Q921 567 1028 572Z" />
		<path fill="#2015a2" opacity=".65" d="M992 174Q980 417 895 577L811 593Q937 563 1028 572Z" />
		<path fill="url(#fold)" d="M992 174Q1031 407 938 576L1028 572Z" />
		<path fill="#699dff" opacity=".56" d="M992 174Q953 395 843 549Q933 437 981 259Z" />
		<path fill="url(#jib)" d="M1000 139Q1210 307 1199 553L1049 568Q1087 380 1000 139Z" />
		<path fill="url(#fold)" d="M1000 139Q1132 348 1140 559L1049 568Q1087 380 1000 139Z" />
		<path
			fill="#163fd3"
			opacity=".55"
			d="M1000 139Q1104 378 1090 564L1049 568Q1087 380 1000 139Z"
		/>
		<path fill="#93faff" opacity=".74" d="M1000 139Q1189 311 1199 553Q1210 309 1000 139Z" />
		<path
			fill="none"
			stroke="#c1eeff"
			opacity=".32"
			d="M875 492q68-17 145-17m-100-76q48-13 93-14m-62-62q31-8 57-8m51 165q64 0 137-10m-138-73q61 1 123-13m-132-58q52 0 111-13"
		/>
		<path fill="#1c307e" d="m825 591 205-21v6l-204 19zM894 618l73-20 31-13 78-5 61 20z" />
		<path fill="#def4ff" d="m933 604 41-16 96-7 35 15-19 7z" />
		<path fill="#4476dc" d="m960 596 22-7 15-1-1 6zm44-8 22-2v5l-23 2zm40-3 21-2 10 6-30 1z" />
		<path fill="url(#hull)" d="M831 611Q1054 603 1227 571L1157 637Q1035 654 875 644Z" />
		<path fill="#4164e5" d="M831 611Q1054 603 1227 571L1203 593Q1050 625 853 628Z" />
		<path fill="#fff" d="M830 607Q1010 604 1234 566L1224 576Q1042 610 831 614Z" />
		<path fill="#81dbff" d="M864 636Q1083 628 1203 594Q1090 632 864 639Z" />
	</g>
	<g class="glints" fill="var(--spark)">
		<use href="#spark" transform="translate(1152 212) scale(1.45)" />
		<use href="#spark" x="1186" y="175" />
		<use href="#spark" transform="translate(1141 163) scale(.56)" />
	</g>
	<path
		fill="#eefaff"
		d="M515 650q215-1 302-10l-7-3 35 3 18-4 23 2 47 8 104-3-94 7-113-1-25 2zm507-5 101-10 38-8 18-8-10 8 35-6-23 9 54 1-99 10-46 1 33-4z"
	/>
	<g fill="white" opacity=".63">
		<use href="#ripples" transform="translate(44 685) scale(2 1.2)" />
		<use href="#ripples" transform="translate(532 662) scale(1.3 1.9)" />
		<use href="#ripples" transform="translate(1220 694) scale(1.7 1.85)" />
		<use href="#spark" transform="translate(755 666) scale(.58)" />
		<use href="#spark" transform="translate(1234 678) scale(.84)" />
		<use href="#spark" transform="translate(1198 722) scale(.39)" />
	</g>
</svg>

<style>
	.scene {
		--sun: #fffdeb;
		--light: #ffe5b8;
		--cloud: white;
		--bird: #475da2;
		--spark: #fff;
		--rigging: #28398a;
		--haze: #c2bfeb;
		--ridge: #929fe4;
		--rock: #657fd2;
		--cliff: #3457b1;
		--shore: #a9dfff;
		--water: #70bbff;
		--deep: #426eea;
		position: absolute;
		bottom: 0;
		left: 50%;
		width: 183.333%;
		height: 100%;
		transform: translateX(-50%);
		pointer-events: none;
	}
	:global(.dark) .scene {
		--sun: #d9f6ff;
		--light: #6881ed;
		--cloud: #627ed0;
		--bird: #101947;
		--spark: #b9faff;
		--rigging: #cadbff;
		--haze: #5555a3;
		--ridge: #393f94;
		--rock: #222b73;
		--cliff: #101954;
		--shore: #5486eb;
		--water: #354fc0;
		--deep: #142676;
	}
	@media (min-width: 1680px) {
		.scene {
			width: max(3080px, 100%);
		}
	}
	@media (max-width: 900px) {
		.scene {
			height: clamp(350px, 80vw, 490px);
			width: clamp(1216px, 278vw, 1702px);
			transform: translateX(-62%);
		}
	}
	@media (prefers-reduced-motion: no-preference) {
		.boat {
			animation: sail 4.5s ease-in-out;
		}
		.glints {
			animation: shimmer 2s ease-in-out 2;
		}
	}
	@keyframes sail {
		50% {
			transform: translateY(-5px);
		}
	}
	@keyframes shimmer {
		50% {
			opacity: 0.4;
		}
	}
</style>
