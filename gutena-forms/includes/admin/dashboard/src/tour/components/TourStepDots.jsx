/**
 * Spotlight-step dot progress indicators (14 steps).
 *
 * @since 1.9.0
 * @package Gutena Forms
 */

import { TOUR_SPOTLIGHT_COUNT, TOUR_SPOTLIGHT_FIRST } from '../constants';

/**
 * @param {Object} props
 * @param {number} props.currentStep Internal step index (spotlight 1–14).
 * @param {string} props.sectionColor
 */
const TourStepDots = ( { currentStep, sectionColor } ) => {
	const activeDot =
		currentStep >= TOUR_SPOTLIGHT_FIRST
			? currentStep - TOUR_SPOTLIGHT_FIRST
			: -1;

	return (
		<div
			className="gutena-forms-tour-dots"
			role="group"
			aria-label="Tour progress steps"
		>
			{ Array.from( { length: TOUR_SPOTLIGHT_COUNT } ).map( ( _, index ) => {
				let stateClass = 'gutena-forms-tour-dots__dot--future';

				if ( index === activeDot ) {
					stateClass = 'gutena-forms-tour-dots__dot--current';
				} else if ( index < activeDot ) {
					stateClass = 'gutena-forms-tour-dots__dot--past';
				}

				return (
					<span
						key={ index }
						className={ `gutena-forms-tour-dots__dot ${ stateClass }` }
						style={ { '--gf-tour-accent': sectionColor } }
						aria-hidden="true"
					/>
				);
			} ) }
		</div>
	);
};

export default TourStepDots;