// ABSEEXML Local v1.0.1 — Realistic Clean Presets (3 Schemas), Red-Team Dirty Preset & Blank CSV Template Builder.
import { getSchema } from './absee-spec-data.mjs';

export function createBlankRow(schemaId) {
  const s = getSchema(schemaId);
  const row = {};
  if (!s) return row;
  for (const f of s.fields) row[f.name] = '';
  return row;
}

function hydrateRow(schemaId, partial) {
  return { ...createBlankRow(schemaId), ...partial };
}

export function buildPreset(presetId) {
  if (presetId === 'autoloan_clean') {
    return {
      schemaId: 'AutoLoan',
      label: 'AutoLoan Clean (2 assets · 72f · Repeatable subvented)',
      rows: [
        hydrateRow('AutoLoan', {
          assetTypeNumber: 'AutoLoan-2026-A',
          assetNumber: 'AL-2026-000101',
          reportingPeriodBeginningDate: '11-01-2025',
          reportingPeriodEndingDate: '11-30-2025',
          originatorName: 'Northstar Auto Finance Corp',
          originationDate: '06/2024',
          originalLoanAmount: '32500.00',
          originalLoanTerm: '60',
          loanMaturityDate: '06/2029',
          originalInterestRatePercentage: '0.05490000',
          interestCalculationTypeCode: '1',
          originalInterestRateTypeCode: '1',
          originalInterestOnlyTermNumber: '0',
          originalFirstPaymentDate: '07/2024',
          underwritingIndicator: 'true',
          gracePeriodNumber: '10',
          paymentTypeCode: '2',
          subvented: '1;2',
          vehicleManufacturerName: 'Toyota',
          vehicleModelName: 'RAV4 Hybrid',
          vehicleNewUsedCode: '1',
          vehicleModelYear: '2024',
          vehicleTypeCode: '3',
          vehicleValueAmount: '36400.00',
          vehicleValueSourceCode: '1',
          obligorCreditScoreType: 'FICO Auto Score 8',
          obligorCreditScore: '742',
          obligorIncomeVerificationLevelCode: '3',
          obligorEmploymentVerificationCode: '3',
          coObligorIndicator: 'false',
          paymentToIncomePercentage: '0.09850000',
          obligorGeographicLocation: 'TX',
          assetAddedIndicator: 'false',
          remainingTermToMaturityNumber: '43',
          reportingPeriodModificationIndicator: 'false',
          servicingAdvanceMethodCode: '1',
          reportingPeriodBeginningLoanBalanceAmount: '25410.50',
          nextReportingPeriodPaymentAmountDue: '620.45',
          reportingPeriodInterestRatePercentage: '0.05490000',
          nextInterestRatePercentage: '0.05490000',
          servicingFeePercentage: '0.01000000',
          scheduledInterestAmount: '116.25',
          scheduledPrincipalAmount: '504.20',
          reportingPeriodActualEndBalanceAmount: '24906.30',
          reportingPeriodScheduledPaymentAmount: '620.45',
          totalActualAmountPaid: '620.45',
          actualInterestCollectedAmount: '116.25',
          actualPrincipalCollectedAmount: '504.20',
          interestPaidThroughDate: '11-30-2025',
          currentDelinquencyStatus: '0',
          primaryLoanServicerName: 'Northstar Auto Servicing LLC',
          assetSubjectDemandIndicator: 'false',
          repossessedIndicator: 'false'
        }),
        hydrateRow('AutoLoan', {
          assetTypeNumber: 'AutoLoan-2026-A',
          assetNumber: 'AL-2026-000102',
          reportingPeriodBeginningDate: '11-01-2025',
          reportingPeriodEndingDate: '11-30-2025',
          originatorName: 'Northstar Auto Finance Corp',
          originationDate: '09/2023',
          originalLoanAmount: '24800.00',
          originalLoanTerm: '48',
          loanMaturityDate: '09/2027',
          originalInterestRatePercentage: '0.06250000',
          interestCalculationTypeCode: '1',
          originalInterestRateTypeCode: '1',
          originalFirstPaymentDate: '10/2023',
          underwritingIndicator: 'true',
          paymentTypeCode: '2',
          subvented: '0',
          vehicleManufacturerName: 'Honda',
          vehicleModelName: 'CR-V',
          vehicleNewUsedCode: '2',
          vehicleModelYear: '2022',
          vehicleTypeCode: '3',
          vehicleValueAmount: '27200.00',
          vehicleValueSourceCode: '2',
          obligorCreditScoreType: 'FICO Auto Score 8',
          obligorCreditScore: '718',
          obligorIncomeVerificationLevelCode: '2',
          obligorEmploymentVerificationCode: '2',
          coObligorIndicator: 'true',
          obligorGeographicLocation: 'OH',
          assetAddedIndicator: 'false',
          remainingTermToMaturityNumber: '22',
          reportingPeriodModificationIndicator: 'true',
          reportingPeriodBeginningLoanBalanceAmount: '13200.00',
          reportingPeriodActualEndBalanceAmount: '12680.00',
          reportingPeriodScheduledPaymentAmount: '585.10',
          totalActualAmountPaid: '585.10',
          interestPaidThroughDate: '11-30-2025',
          currentDelinquencyStatus: '0',
          primaryLoanServicerName: 'Northstar Auto Servicing LLC',
          assetSubjectDemandIndicator: 'false',
          modificationTypeCode: '1;4',
          paymentExtendedNumber: '2',
          repossessedIndicator: 'false'
        })
      ]
    };
  }

  if (presetId === 'autoloan_redteam') {
    return {
      schemaId: 'AutoLoan',
      label: 'AutoLoan Red-Team (Dirty Whitespace / PII / Non-ASCII / Bad Enum)',
      rows: [
        hydrateRow('AutoLoan', {
          assetTypeNumber: ' \u201CAutoLoan-RT\u201D ',
          assetNumber: 'AL-RT-001',
          reportingPeriodBeginningDate: '2025-11-01',
          reportingPeriodEndingDate: '11-30-2025',
          originatorName: 'Servicer \u2014 call +447911123456 ops@example.com_v2 \u2605',
          originationDate: '2024-06',
          originalLoanAmount: '31000.50',
          originalLoanTerm: '60',
          underwritingIndicator: 'TRUE',
          subvented: '1 ; 1 ; 2',
          vehicleNewUsedCode: '999',
          obligorGeographicLocation: 'SSN 123-45-6789 / +49(30)12345678 / 44-20-7946-0958',
          reportingPeriodActualEndBalanceAmount: '21500.00',
          primaryLoanServicerName: 'Contact 07700 900123 or 0171 2345678 for payoff'
        })
      ]
    };
  }

  if (presetId === 'autolease_clean') {
    return {
      schemaId: 'AutoLease',
      label: 'AutoLease Clean (2 assets · 66f · DemandResolutionDate)',
      rows: [
        hydrateRow('AutoLease', {
          assetTypeNumber: 'AutoLease-2026-B',
          assetNumber: 'LS-2026-000201',
          reportingPeriodBeginDate: '11-01-2025',
          reportingPeriodEndDate: '11-30-2025',
          originatorName: 'Pacific Fleet Leasing Inc',
          originationDate: '04/2024',
          acquisitionCost: '41200.00',
          originalLeaseTermNumber: '36',
          scheduledTerminationDate: '04/2027',
          originalFirstPaymentDate: '05/2024',
          underwritingIndicator: 'true',
          gracePeriod: '10',
          paymentTypeCode: '2',
          subvented: '1;2',
          vehicleManufacturerName: 'Ford',
          vehicleModelName: 'Mustang Mach-E',
          vehicleNewUsedCode: '1',
          vehicleModelYear: '2024',
          vehicleTypeCode: '3',
          vehicleValueAmount: '44500.00',
          vehicleValueSourceCode: '1',
          baseResidualValue: '23100.00',
          baseResidualSourceCode: '2',
          contractResidualValue: '24000.00',
          lesseeCreditScoreType: 'FICO Auto Score 9',
          lesseeCreditScore: '765',
          lesseeIncomeVerificationLevelCode: '3',
          lesseeEmploymentVerificationCode: '3',
          coLesseePresentIndicator: 'false',
          paymentToIncomePercentage: '0.08200000',
          lesseeGeographicLocation: 'CA',
          assetAddedIndicator: 'false',
          remainingTermNumber: '17',
          reportingPeriodModificationIndicator: 'false',
          servicingAdvanceMethodCode: '1',
          reportingPeriodSecuritizationValueAmount: '31850.00',
          securitizationDiscountRate: '0.07250000',
          nextReportingPeriodPaymentAmountDue: '545.00',
          reportingPeriodEndingActualBalanceAmount: '31305.00',
          reportingPeriodScheduledPaymentAmount: '545.00',
          totalActualAmountPaid: '545.00',
          paidThroughDate: '11-30-2025',
          currentDelinquencyStatus: '0',
          primaryLeaseServicerName: 'Pacific Lease Servicing',
          assetSubjectDemandIndicator: 'true',
          assetSubjectDemandStatusCode: '3',
          DemandResolutionDate: '11-18-2025',
          repurchaserName: 'Pacific Fleet Leasing Inc',
          repurchaseOrReplacementReasonCode: '4',
          terminationIndicator: '1;2'
        }),
        hydrateRow('AutoLease', {
          assetTypeNumber: 'AutoLease-2026-B',
          assetNumber: 'LS-2026-000202',
          reportingPeriodBeginDate: '11-01-2025',
          reportingPeriodEndDate: '11-30-2025',
          originatorName: 'Pacific Fleet Leasing Inc',
          originationDate: '08/2023',
          acquisitionCost: '35800.00',
          originalLeaseTermNumber: '36',
          scheduledTerminationDate: '08/2026',
          originalFirstPaymentDate: '09/2023',
          underwritingIndicator: 'true',
          paymentTypeCode: '2',
          subvented: '0',
          vehicleManufacturerName: 'Subaru',
          vehicleModelName: 'Outback',
          vehicleNewUsedCode: '1',
          vehicleModelYear: '2023',
          vehicleTypeCode: '3',
          baseResidualValue: '20900.00',
          baseResidualSourceCode: '2',
          lesseeGeographicLocation: 'WA',
          remainingTermNumber: '9',
          reportingPeriodEndingActualBalanceAmount: '24150.00',
          totalActualAmountPaid: '468.00',
          paidThroughDate: '11-30-2025',
          currentDelinquencyStatus: '0',
          primaryLeaseServicerName: 'Pacific Lease Servicing'
        })
      ]
    };
  }

  return {
    schemaId: 'DebtSecurities',
    label: 'DebtSecurities Clean (2 assets · 60f · CIK & FileNumber)',
    rows: [
      hydrateRow('DebtSecurities', {
        assetTypeNumber: 'ABS-DS-2026-C',
        assetNumber: 'DS-2026-000301',
        assetGroupNumber: '1',
        reportPeriodBeginningDate: '11-01-2025',
        reportPeriodEndDate: '11-30-2025',
        issuerName: 'Meridian Corporate Receivables Trust 2025-1',
        originalIssuanceDate: '03/2025',
        originalSecurityAmount: '5000000.00',
        originalSecurityTermNumber: '60',
        securityMaturityDate: '03/2030',
        originalAmortizationTermNumber: '60',
        originalInterestRatePercentage: '0.05750000',
        accrualTypeCode: '1',
        interestRateTypeCode: '1',
        originalInterestOnlyTermNumber: '0',
        firstPaymentDate: '04/2025',
        underwritingIndicator: 'true',
        securityTitleName: 'Class A-1 Asset-Backed Notes',
        denominationNumber: '1000.00',
        currencyName: 'USD',
        trusteeName: 'Harbor National Trust Bank N.A.',
        secFileNumber: '333-284120',
        cik: '0000350001',
        callableIndicator: 'true',
        paymentFrequencyCode: '1',
        zeroCouponIndicator: 'false',
        assetAddedIndicator: 'false',
        assetModifiedIndicator: 'false',
        reportPeriodBeginningAssetBalanceAmount: '4625000.00',
        reportPeriodBeginningScheduledAssetBalanceAmount: '4625000.00',
        reportPeriodScheduledPaymentAmount: '96045.12',
        reportPeriodInterestRatePercentage: '0.05750000',
        totalActualPaidAmount: '96045.12',
        actualInterestCollectionAmount: '22161.46',
        actualPrincipalCollectedAmount: '73883.66',
        scheduledInterestAmount: '22161.46',
        scheduledPrincipalAmount: '73883.66',
        endReportingPeriodActualBalanceAmount: '4551116.34',
        endReportingPeriodScheduledBalanceAmount: '4551116.34',
        servicingFeePercentage: '0.00500000',
        remainingTermToMaturityNumber: '52',
        currentDelinquentStatusNumber: '0',
        paymentPastDueDaysNumber: '0',
        paymentPastDueNumber: '0',
        nextReportPeriodPaymentDueAmount: '96045.12',
        nextDueDate: '12/2025',
        primaryLoanServicerName: 'Meridian Servicing LLC',
        assetSubjectToDemandIndicator: 'false',
        repurchaseReplacementReasonCode: '1;4'
      }),
      hydrateRow('DebtSecurities', {
        assetTypeNumber: 'ABS-DS-2026-C',
        assetNumber: 'DS-2026-000302',
        assetGroupNumber: '1',
        reportPeriodBeginningDate: '11-01-2025',
        reportPeriodEndDate: '11-30-2025',
        issuerName: 'Meridian Corporate Receivables Trust 2025-1',
        originalIssuanceDate: '03/2025',
        originalSecurityAmount: '2500000.00',
        originalSecurityTermNumber: '60',
        securityMaturityDate: '03/2030',
        originalInterestRatePercentage: '0.06400000',
        accrualTypeCode: '3',
        interestRateTypeCode: '1',
        firstPaymentDate: '04/2025',
        underwritingIndicator: 'true',
        securityTitleName: 'Class B Subordinated Notes',
        currencyName: 'USD',
        trusteeName: 'Harbor National Trust Bank N.A.',
        secFileNumber: '811-21081',
        cik: '0001829450',
        callableIndicator: 'false',
        paymentFrequencyCode: '1',
        zeroCouponIndicator: 'false',
        endReportingPeriodActualBalanceAmount: '2310000.00',
        remainingTermToMaturityNumber: '52',
        currentDelinquentStatusNumber: '0',
        primaryLoanServicerName: 'Meridian Servicing LLC',
        assetSubjectToDemandIndicator: 'false'
      })
    ]
  };
}

export function buildBlankTemplateCsv(schemaId) {
  const s = getSchema(schemaId);
  if (!s) return '';
  const header = s.fields.map((f) => f.name).join(',');
  const sampleVals = s.fields.map((f) => {
    if (f.name === 'assetTypeNumber') return `${s.shortLabel}-Pool-1`;
    if (f.name === 'assetNumber') return 'ASSET-0001';
    if (f.name === s.beginDateField) return '11-01-2025';
    if (f.name === s.endDateField) return '11-30-2025';
    return '';
  }).join(',');
  return `${header}\n${sampleVals}\n`;
}
