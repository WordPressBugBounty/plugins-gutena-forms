/**
 * Tour progress bar (spotlight steps 1–14).
 *
 * @since 1.9.0
 * @package Gutena Forms
 */

import { TOUR_SPOTLIGHT_COUNT, TOUR_SPOTLIGHT_FIRST } from '../constants';

/**
 * @param {Object} props
 * @param {number} props.currentStep
 * @param {string} props.sectionColor
 */
const TourProgressBar = ( { currentStep, sectionColor } ) => {
	const displayStep = Math.max(
		0,
		Math.min(
			currentStep - TOUR_SPOTLIGHT_FIRST + 1,
			TOUR_SPOTLIGHT_COUNT
		)
	);
	const fillPercent = ( displayStep / TOUR_SPOTLIGHT_COUNT ) * 100;

	return (
		<div
			className="gutena-forms-tour-progress"
			role="progressbar"
			aria-valuemin={ 0 }
			aria-valuemax={ TOUR_SPOTLIGHT_COUNT }
			aria-valuenow={ displayStep }
			style={ { '--gf-tour-accent': sectionColor } }
		>
			<div
				className="gutena-forms-tour-progress__fill"
				style={ { width: `${ fillPercent }%` } }
			/>
		</div>
	);
};

export default TourProgressBar;