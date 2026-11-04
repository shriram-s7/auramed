"""Clinician-authored review (findings, assessment, plan) merged into the existing report content.

The review lives on the scan (doctor_modifications['clinical_review']). It is merged into the
report's own sections instead of replacing the report, so the AI-assisted report layout is kept.
"""
from copy import deepcopy

REQUIRED_FIELDS = ('findings', 'assessment', 'plan')


def review_of(scan):
    return (scan.doctor_modifications or {}).get('clinical_review') or {}


def _set_section(content, key, field, value):
    """Set content[key][field] (and the mirrored content['sections'][key][field]) without dropping other data."""
    sections = content.get('sections')
    for container in (content, sections if isinstance(sections, dict) else None):
        if container is None:
            continue
        section = container.get(key)
        section = dict(section) if isinstance(section, dict) else {}
        section[field] = value
        container[key] = section


def apply_review(content, review):
    """Return a copy of report content with the clinician review merged in."""
    content = deepcopy(content or {})
    content['clinical_review'] = review
    if str(review.get('assessment', '')).strip():
        _set_section(content, 'clinical_summary', 'summary_text', review['assessment'].strip())
    if str(review.get('findings', '')).strip():
        _set_section(content, 'imaging_findings', 'description', review['findings'].strip())
    if str(review.get('plan', '')).strip():
        _set_section(content, 'recommendations', 'recommendations_list', [review['plan'].strip()])
    return content


def signing_blocker(scan):
    """Reason signing must wait, or None. Reports with no clinical review keep the original signing flow."""
    review = review_of(scan) if scan is not None else {}
    if not review:
        return None
    if not review.get('complete'):
        return 'Complete the clinician review before finalizing this report.'
    if any(not str(review.get(k, '')).strip() for k in REQUIRED_FIELDS):
        return 'Findings, assessment and next steps are required before finalizing.'
    return None
