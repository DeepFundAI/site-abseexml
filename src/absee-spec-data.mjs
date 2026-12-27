// ABSEEXML Local v1.0.1 — Canonical SEC EDGAR ABS XML Tech Spec v3.2 (March 2025 · absxml-31.zip) 3-XSD Schema Catalog.
// Auto-generated from official SEC XSDs (AutoLoan 72f / AutoLease 66f / DebtSecurities 60f ONLY; RMBS/CMBS/EX-103 excluded).

export const SPEC_META = Object.freeze({
  productName: 'ABSEEXML Local',
  version: '1.0.1',
  specVersion: 'EDGAR ABS XML Tech Spec v3.2 (March 2025 · absxml-31.zip)',
  sourceZipSha256: '0d5dcc22e9e9dba6454133cfacac5c8059b869262312da49af3213f8b159d995',
  excludedSchemas: ['RMBS (273f)', 'CMBS (155f)', 'EX-103']
});

export const COPYRIGHT_GUARD_TOKENS = Object.freeze([
  'DeepFundAI', 'Original Work', 'All Rights Reserved', 'abseexml.deepfundai.com', 'ABSEEXML Local'
]);

export const EXCLUDED_NAMESPACES = Object.freeze({
  'http://www.sec.gov/edgar/document/absee/rmbs/assetdata': 'RMBS (273-field Residential Mortgage — excluded from 1-day MVP)',
  'http://www.sec.gov/edgar/document/absee/cmbs/assetdata': 'CMBS (155-field Commercial Mortgage — excluded from 1-day MVP)',
  'http://www.sec.gov/edgar/document/absee/ex103/additional': 'EX-103 Additional Narrative Attachment (excluded from 1-day MVP)'
});

export const SCHEMA_ORDER = Object.freeze(['AutoLoan', 'AutoLease', 'DebtSecurities']);

export const SCHEMAS = Object.freeze({
  "AutoLoan": {
    "id": "AutoLoan",
    "code": "ABS-AUTOLOAN",
    "label": "Auto Loan (72 fields \u00b7 Item 3)",
    "shortLabel": "AutoLoan",
    "beginDateField": "reportingPeriodBeginningDate",
    "endDateField": "reportingPeriodEndingDate",
    "balanceField": "reportingPeriodActualEndBalanceAmount",
    "origAmountField": "originalLoanAmount",
    "entityField": "originatorName",
    "xsdFile": "eis_ABS_AutoLoanAssetData.xsd",
    "xsdSha256": "0bcc9bf97168f10de01034bda7f1612231f9e5a7c9649954b1a01b40169f3475",
    "targetNamespace": "http://www.sec.gov/edgar/document/absee/autoloan/assetdata",
    "fieldCount": 72,
    "nodeCount": 74,
    "repeatableFields": [
      "subvented",
      "zeroBalanceCode",
      "repurchaseReplacementReasonCode",
      "modificationTypeCode"
    ],
    "groups": [
      "1. Asset ID & Reporting Period",
      "2. Origination & Loan Terms",
      "3. Vehicle Collateral",
      "4. Obligor Profile",
      "5. Balances, Fees & Payment Activity",
      "6. Delinquency, Servicing, Repurchase & Loss"
    ],
    "fields": [
      {
        "name": "assetTypeNumber",
        "index": 1,
        "group": "1. Asset ID & Reporting Period",
        "kind": "string",
        "required": true,
        "repeatable": false,
        "xsdType": "STRING_100_TYPE",
        "minLength": 1,
        "maxLength": 100
      },
      {
        "name": "assetNumber",
        "index": 2,
        "group": "1. Asset ID & Reporting Period",
        "kind": "string",
        "required": true,
        "repeatable": false,
        "xsdType": "STRING_25_TYPE",
        "minLength": 1,
        "maxLength": 25
      },
      {
        "name": "reportingPeriodBeginningDate",
        "index": 3,
        "group": "1. Asset ID & Reporting Period",
        "kind": "date_mdy",
        "required": false,
        "repeatable": false,
        "xsdType": "DATE_TYPE"
      },
      {
        "name": "reportingPeriodEndingDate",
        "index": 4,
        "group": "1. Asset ID & Reporting Period",
        "kind": "date_mdy",
        "required": false,
        "repeatable": false,
        "xsdType": "DATE_TYPE"
      },
      {
        "name": "originatorName",
        "index": 5,
        "group": "2. Origination & Loan Terms",
        "kind": "string",
        "required": false,
        "repeatable": false,
        "xsdType": "STRING_50_TYPE",
        "minLength": 1,
        "maxLength": 50
      },
      {
        "name": "originationDate",
        "index": 6,
        "group": "2. Origination & Loan Terms",
        "kind": "date_my",
        "required": false,
        "repeatable": false,
        "xsdType": "DATE_MM_YYYY_TYPE"
      },
      {
        "name": "originalLoanAmount",
        "index": 7,
        "group": "2. Origination & Loan Terms",
        "kind": "decimal",
        "required": false,
        "repeatable": false,
        "xsdType": "DECIMAL_TYPE20_8"
      },
      {
        "name": "originalLoanTerm",
        "index": 8,
        "group": "2. Origination & Loan Terms",
        "kind": "integer",
        "required": false,
        "repeatable": false,
        "xsdType": "INTEGER_TYPE_8_A"
      },
      {
        "name": "loanMaturityDate",
        "index": 9,
        "group": "2. Origination & Loan Terms",
        "kind": "date_my",
        "required": false,
        "repeatable": false,
        "xsdType": "DATE_MM_YYYY_TYPE"
      },
      {
        "name": "originalInterestRatePercentage",
        "index": 10,
        "group": "2. Origination & Loan Terms",
        "kind": "decimal",
        "required": false,
        "repeatable": false,
        "xsdType": "DECIMAL_TYPE20_8"
      },
      {
        "name": "interestCalculationTypeCode",
        "index": 11,
        "group": "2. Origination & Loan Terms",
        "kind": "enum",
        "required": false,
        "repeatable": false,
        "xsdType": "INTR_CALC_TYP_CODE_TYPE",
        "enumValues": [
          "1",
          "98"
        ],
        "enumLabels": {
          "1": "Simple",
          "98": "Other"
        }
      },
      {
        "name": "originalInterestRateTypeCode",
        "index": 12,
        "group": "2. Origination & Loan Terms",
        "kind": "enum",
        "required": false,
        "repeatable": false,
        "xsdType": "ORIG_INTR_RT_TYP_CODE_TYPE",
        "enumValues": [
          "1",
          "2",
          "98"
        ],
        "enumLabels": {
          "1": "Fixed",
          "2": "Adjustable",
          "98": "Other"
        }
      },
      {
        "name": "originalInterestOnlyTermNumber",
        "index": 13,
        "group": "2. Origination & Loan Terms",
        "kind": "integer",
        "required": false,
        "repeatable": false,
        "xsdType": "INTEGER_TYPE_8_A"
      },
      {
        "name": "originalFirstPaymentDate",
        "index": 14,
        "group": "2. Origination & Loan Terms",
        "kind": "date_my",
        "required": false,
        "repeatable": false,
        "xsdType": "DATE_MM_YYYY_TYPE"
      },
      {
        "name": "underwritingIndicator",
        "index": 15,
        "group": "2. Origination & Loan Terms",
        "kind": "boolean",
        "required": false,
        "repeatable": false,
        "xsdType": "TRUE_FALSE_TYPE"
      },
      {
        "name": "gracePeriodNumber",
        "index": 16,
        "group": "2. Origination & Loan Terms",
        "kind": "integer",
        "required": false,
        "repeatable": false,
        "xsdType": "INTEGER_TYPE_8_A"
      },
      {
        "name": "paymentTypeCode",
        "index": 17,
        "group": "2. Origination & Loan Terms",
        "kind": "enum",
        "required": false,
        "repeatable": false,
        "xsdType": "PYMNT_TYP_CODE_TYPE",
        "enumValues": [
          "1",
          "2",
          "3",
          "4",
          "98"
        ],
        "enumLabels": {
          "1": "Bi-Weekly",
          "2": "Monthly",
          "3": "Quarterly",
          "4": "Balloon",
          "98": "Other"
        }
      },
      {
        "name": "subvented",
        "index": 18,
        "group": "2. Origination & Loan Terms",
        "kind": "enum",
        "required": false,
        "repeatable": true,
        "xsdType": "SUBVNT_CODE_TYPE",
        "enumValues": [
          "0",
          "1",
          "2",
          "98"
        ],
        "enumLabels": {
          "0": "No",
          "1": "Yes - Rate Subvention",
          "2": "Yes - Cash Rebate",
          "98": "Yes - Other"
        }
      },
      {
        "name": "vehicleManufacturerName",
        "index": 19,
        "group": "3. Vehicle Collateral",
        "kind": "string",
        "required": false,
        "repeatable": false,
        "xsdType": "STRING_30_TYPE",
        "minLength": 1,
        "maxLength": 30
      },
      {
        "name": "vehicleModelName",
        "index": 20,
        "group": "3. Vehicle Collateral",
        "kind": "string",
        "required": false,
        "repeatable": false,
        "xsdType": "STRING_30_TYPE",
        "minLength": 1,
        "maxLength": 30
      },
      {
        "name": "vehicleNewUsedCode",
        "index": 21,
        "group": "3. Vehicle Collateral",
        "kind": "enum",
        "required": false,
        "repeatable": false,
        "xsdType": "VHCL_NEW_USED_CODE_TYPE",
        "enumValues": [
          "1",
          "2"
        ],
        "enumLabels": {
          "1": "New",
          "2": "Used"
        }
      },
      {
        "name": "vehicleModelYear",
        "index": 22,
        "group": "3. Vehicle Collateral",
        "kind": "string",
        "required": false,
        "repeatable": false,
        "xsdType": "STRING_4_TYPE",
        "minLength": 1,
        "maxLength": 4
      },
      {
        "name": "vehicleTypeCode",
        "index": 23,
        "group": "3. Vehicle Collateral",
        "kind": "enum",
        "required": false,
        "repeatable": false,
        "xsdType": "VHCL_TYP_CODE_TYPE",
        "enumValues": [
          "1",
          "2",
          "3",
          "4",
          "98",
          "99"
        ],
        "enumLabels": {
          "1": "Car",
          "2": "Truck",
          "3": "SUV",
          "4": "Motorcycle",
          "98": "Other",
          "99": "Unknown"
        }
      },
      {
        "name": "vehicleValueAmount",
        "index": 24,
        "group": "3. Vehicle Collateral",
        "kind": "decimal",
        "required": false,
        "repeatable": false,
        "xsdType": "DECIMAL_TYPE20_8"
      },
      {
        "name": "vehicleValueSourceCode",
        "index": 25,
        "group": "3. Vehicle Collateral",
        "kind": "enum",
        "required": false,
        "repeatable": false,
        "xsdType": "VHCL_VAL_SRC_CODE_TYPE",
        "enumValues": [
          "1",
          "2",
          "3",
          "98"
        ],
        "enumLabels": {
          "1": "Invoice Price",
          "2": "MSRP",
          "3": "Kelly Blue Book",
          "98": "Other"
        }
      },
      {
        "name": "obligorCreditScoreType",
        "index": 26,
        "group": "4. Obligor Profile",
        "kind": "string",
        "required": false,
        "repeatable": false,
        "xsdType": "STRING_35_TYPE",
        "minLength": 1,
        "maxLength": 35
      },
      {
        "name": "obligorCreditScore",
        "index": 27,
        "group": "4. Obligor Profile",
        "kind": "string",
        "required": false,
        "repeatable": false,
        "xsdType": "STRING_20_TYPE",
        "minLength": 1,
        "maxLength": 20
      },
      {
        "name": "obligorIncomeVerificationLevelCode",
        "index": 28,
        "group": "4. Obligor Profile",
        "kind": "enum",
        "required": false,
        "repeatable": false,
        "xsdType": "OBLGR_INCM_VRFCTN_LVL_CODE_TYPE",
        "enumValues": [
          "1",
          "2",
          "3",
          "4",
          "5"
        ],
        "enumLabels": {
          "1": "Not stated, not verified",
          "2": "Stated, not verified",
          "3": "Stated, verified but not to level 4 or level 5",
          "4": "Stated, \"level 4\" verifiedLevel 4 income verification = Previous",
          "5": "Stated, \"level 5\" verifiedLevel 5 income verification = 24 month"
        }
      },
      {
        "name": "obligorEmploymentVerificationCode",
        "index": 29,
        "group": "4. Obligor Profile",
        "kind": "enum",
        "required": false,
        "repeatable": false,
        "xsdType": "OBLGR_EMPLOY_VRFCTN_CODE_TYPE",
        "enumValues": [
          "1",
          "2",
          "3"
        ],
        "enumLabels": {
          "1": "Not stated, not verified",
          "2": "Stated, not verified",
          "3": "Stated, level 3 verified Level 3 verified = Direct independent v"
        }
      },
      {
        "name": "coObligorIndicator",
        "index": 30,
        "group": "4. Obligor Profile",
        "kind": "boolean",
        "required": false,
        "repeatable": false,
        "xsdType": "TRUE_FALSE_TYPE"
      },
      {
        "name": "paymentToIncomePercentage",
        "index": 31,
        "group": "4. Obligor Profile",
        "kind": "decimal",
        "required": false,
        "repeatable": false,
        "xsdType": "DECIMAL_TYPE20_8"
      },
      {
        "name": "obligorGeographicLocation",
        "index": 32,
        "group": "4. Obligor Profile",
        "kind": "string",
        "required": false,
        "repeatable": false,
        "xsdType": "STRING_100_TYPE",
        "minLength": 1,
        "maxLength": 100
      },
      {
        "name": "assetAddedIndicator",
        "index": 33,
        "group": "5. Balances, Fees & Payment Activity",
        "kind": "boolean",
        "required": false,
        "repeatable": false,
        "xsdType": "TRUE_FALSE_TYPE"
      },
      {
        "name": "remainingTermToMaturityNumber",
        "index": 34,
        "group": "5. Balances, Fees & Payment Activity",
        "kind": "integer",
        "required": false,
        "repeatable": false,
        "xsdType": "INTEGER_TYPE_8_A"
      },
      {
        "name": "reportingPeriodModificationIndicator",
        "index": 35,
        "group": "5. Balances, Fees & Payment Activity",
        "kind": "boolean",
        "required": false,
        "repeatable": false,
        "xsdType": "TRUE_FALSE_TYPE"
      },
      {
        "name": "servicingAdvanceMethodCode",
        "index": 36,
        "group": "5. Balances, Fees & Payment Activity",
        "kind": "enum",
        "required": false,
        "repeatable": false,
        "xsdType": "SRVC_ADV_METH_CODE_TYPE",
        "enumValues": [
          "1",
          "2",
          "3",
          "4",
          "99"
        ],
        "enumLabels": {
          "1": "No advancing",
          "2": "Interest only",
          "3": "Principal only",
          "4": "Principal and Interest",
          "99": "Unavailable"
        }
      },
      {
        "name": "reportingPeriodBeginningLoanBalanceAmount",
        "index": 37,
        "group": "5. Balances, Fees & Payment Activity",
        "kind": "decimal",
        "required": false,
        "repeatable": false,
        "xsdType": "DECIMAL_TYPE20_8"
      },
      {
        "name": "nextReportingPeriodPaymentAmountDue",
        "index": 38,
        "group": "5. Balances, Fees & Payment Activity",
        "kind": "decimal",
        "required": false,
        "repeatable": false,
        "xsdType": "DECIMAL_TYPE20_8"
      },
      {
        "name": "reportingPeriodInterestRatePercentage",
        "index": 39,
        "group": "5. Balances, Fees & Payment Activity",
        "kind": "decimal",
        "required": false,
        "repeatable": false,
        "xsdType": "DECIMAL_TYPE20_8"
      },
      {
        "name": "nextInterestRatePercentage",
        "index": 40,
        "group": "5. Balances, Fees & Payment Activity",
        "kind": "decimal",
        "required": false,
        "repeatable": false,
        "xsdType": "DECIMAL_TYPE20_8"
      },
      {
        "name": "servicingFeePercentage",
        "index": 41,
        "group": "5. Balances, Fees & Payment Activity",
        "kind": "decimal",
        "required": false,
        "repeatable": false,
        "xsdType": "DECIMAL_TYPE20_8"
      },
      {
        "name": "servicingFlatFeeAmount",
        "index": 42,
        "group": "5. Balances, Fees & Payment Activity",
        "kind": "decimal",
        "required": false,
        "repeatable": false,
        "xsdType": "DECIMAL_TYPE20_8"
      },
      {
        "name": "otherServicerFeeRetainedByServicer",
        "index": 43,
        "group": "5. Balances, Fees & Payment Activity",
        "kind": "decimal",
        "required": false,
        "repeatable": false,
        "xsdType": "DECIMAL_TYPE20_8"
      },
      {
        "name": "otherAssessedUncollectedServicerFeeAmount",
        "index": 44,
        "group": "5. Balances, Fees & Payment Activity",
        "kind": "decimal",
        "required": false,
        "repeatable": false,
        "xsdType": "DECIMAL_TYPE20_8"
      },
      {
        "name": "scheduledInterestAmount",
        "index": 45,
        "group": "5. Balances, Fees & Payment Activity",
        "kind": "decimal",
        "required": false,
        "repeatable": false,
        "xsdType": "DECIMAL_TYPE20_8"
      },
      {
        "name": "scheduledPrincipalAmount",
        "index": 46,
        "group": "5. Balances, Fees & Payment Activity",
        "kind": "decimal",
        "required": false,
        "repeatable": false,
        "xsdType": "DECIMAL_TYPE20_8"
      },
      {
        "name": "otherPrincipalAdjustmentAmount",
        "index": 47,
        "group": "5. Balances, Fees & Payment Activity",
        "kind": "decimal",
        "required": false,
        "repeatable": false,
        "xsdType": "DECIMAL_TYPE20_8"
      },
      {
        "name": "reportingPeriodActualEndBalanceAmount",
        "index": 48,
        "group": "5. Balances, Fees & Payment Activity",
        "kind": "decimal",
        "required": false,
        "repeatable": false,
        "xsdType": "DECIMAL_TYPE20_8"
      },
      {
        "name": "reportingPeriodScheduledPaymentAmount",
        "index": 49,
        "group": "5. Balances, Fees & Payment Activity",
        "kind": "decimal",
        "required": false,
        "repeatable": false,
        "xsdType": "DECIMAL_TYPE20_8"
      },
      {
        "name": "totalActualAmountPaid",
        "index": 50,
        "group": "5. Balances, Fees & Payment Activity",
        "kind": "decimal",
        "required": false,
        "repeatable": false,
        "xsdType": "DECIMAL_TYPE20_8"
      },
      {
        "name": "actualInterestCollectedAmount",
        "index": 51,
        "group": "5. Balances, Fees & Payment Activity",
        "kind": "decimal",
        "required": false,
        "repeatable": false,
        "xsdType": "DECIMAL_TYPE20_8"
      },
      {
        "name": "actualPrincipalCollectedAmount",
        "index": 52,
        "group": "5. Balances, Fees & Payment Activity",
        "kind": "decimal",
        "required": false,
        "repeatable": false,
        "xsdType": "DECIMAL_TYPE20_8"
      },
      {
        "name": "actualOtherCollectedAmount",
        "index": 53,
        "group": "5. Balances, Fees & Payment Activity",
        "kind": "decimal",
        "required": false,
        "repeatable": false,
        "xsdType": "DECIMAL_TYPE20_8"
      },
      {
        "name": "servicerAdvancedAmount",
        "index": 54,
        "group": "5. Balances, Fees & Payment Activity",
        "kind": "decimal",
        "required": false,
        "repeatable": false,
        "xsdType": "DECIMAL_TYPE20_8"
      },
      {
        "name": "interestPaidThroughDate",
        "index": 55,
        "group": "5. Balances, Fees & Payment Activity",
        "kind": "date_mdy",
        "required": false,
        "repeatable": false,
        "xsdType": "DATE_TYPE"
      },
      {
        "name": "zeroBalanceEffectiveDate",
        "index": 56,
        "group": "6. Delinquency, Servicing, Repurchase & Loss",
        "kind": "date_my",
        "required": false,
        "repeatable": false,
        "xsdType": "DATE_MM_YYYY_TYPE"
      },
      {
        "name": "zeroBalanceCode",
        "index": 57,
        "group": "6. Delinquency, Servicing, Repurchase & Loss",
        "kind": "enum",
        "required": false,
        "repeatable": true,
        "xsdType": "ZERO_BAL_CODE_TYPE",
        "enumValues": [
          "1",
          "2",
          "3",
          "4",
          "5",
          "99"
        ],
        "enumLabels": {
          "1": "Prepaid or Matured",
          "2": "Third-party Sale",
          "3": "Repurchased or Replaced",
          "4": "Charged-off",
          "5": "Servicing Transfer",
          "99": "Unavailable"
        }
      },
      {
        "name": "currentDelinquencyStatus",
        "index": 58,
        "group": "6. Delinquency, Servicing, Repurchase & Loss",
        "kind": "integer",
        "required": false,
        "repeatable": false,
        "xsdType": "INTEGER_TYPE_8_A"
      },
      {
        "name": "primaryLoanServicerName",
        "index": 59,
        "group": "6. Delinquency, Servicing, Repurchase & Loss",
        "kind": "string",
        "required": false,
        "repeatable": false,
        "xsdType": "STRING_100_TYPE",
        "minLength": 1,
        "maxLength": 100
      },
      {
        "name": "mostRecentServicingTransferReceivedDate",
        "index": 60,
        "group": "6. Delinquency, Servicing, Repurchase & Loss",
        "kind": "date_my",
        "required": false,
        "repeatable": false,
        "xsdType": "DATE_MM_YYYY_TYPE"
      },
      {
        "name": "assetSubjectDemandIndicator",
        "index": 61,
        "group": "6. Delinquency, Servicing, Repurchase & Loss",
        "kind": "boolean",
        "required": false,
        "repeatable": false,
        "xsdType": "TRUE_FALSE_TYPE"
      },
      {
        "name": "assetSubjectDemandStatusCode",
        "index": 62,
        "group": "6. Delinquency, Servicing, Repurchase & Loss",
        "kind": "enum",
        "required": false,
        "repeatable": false,
        "xsdType": "REPRCH_ASSET_SUBJ_DMAND_CODE_TYPE",
        "enumValues": [
          "0",
          "1",
          "2",
          "3",
          "4",
          "98"
        ],
        "enumLabels": {
          "0": "Asset Pending Repurchase or Replacement",
          "1": "Asset Was Repurchased or Replaced",
          "2": "Demand in Dispute",
          "3": "Demand Withdrawn",
          "4": "Demand Rejected",
          "98": "Other"
        }
      },
      {
        "name": "repurchaseAmount",
        "index": 63,
        "group": "6. Delinquency, Servicing, Repurchase & Loss",
        "kind": "decimal",
        "required": false,
        "repeatable": false,
        "xsdType": "DECIMAL_TYPE20_8"
      },
      {
        "name": "demandResolutionDate",
        "index": 64,
        "group": "6. Delinquency, Servicing, Repurchase & Loss",
        "kind": "date_mdy",
        "required": false,
        "repeatable": false,
        "xsdType": "DATE_TYPE"
      },
      {
        "name": "repurchaserName",
        "index": 65,
        "group": "6. Delinquency, Servicing, Repurchase & Loss",
        "kind": "string",
        "required": false,
        "repeatable": false,
        "xsdType": "STRING_30_TYPE",
        "minLength": 1,
        "maxLength": 30
      },
      {
        "name": "repurchaseReplacementReasonCode",
        "index": 66,
        "group": "6. Delinquency, Servicing, Repurchase & Loss",
        "kind": "enum",
        "required": false,
        "repeatable": true,
        "xsdType": "REPRCH_RPLCMNT_REASN_CODE_TYPE",
        "enumValues": [
          "1",
          "2",
          "3",
          "4",
          "5",
          "98",
          "99"
        ],
        "enumLabels": {
          "1": "Fraud",
          "2": "Early Payment Default",
          "3": "Other Recourse Obligation",
          "4": "Reps/Warrants Breach",
          "5": "Servicer Breach",
          "98": "Other",
          "99": "Unknown"
        }
      },
      {
        "name": "chargedoffPrincipalAmount",
        "index": 67,
        "group": "6. Delinquency, Servicing, Repurchase & Loss",
        "kind": "decimal",
        "required": false,
        "repeatable": false,
        "xsdType": "DECIMAL_TYPE20_8"
      },
      {
        "name": "recoveredAmount",
        "index": 68,
        "group": "6. Delinquency, Servicing, Repurchase & Loss",
        "kind": "decimal",
        "required": false,
        "repeatable": false,
        "xsdType": "DECIMAL_TYPE20_8"
      },
      {
        "name": "modificationTypeCode",
        "index": 69,
        "group": "6. Delinquency, Servicing, Repurchase & Loss",
        "kind": "enum",
        "required": false,
        "repeatable": true,
        "xsdType": "MOD_TYPE_CODE_TYPE",
        "enumValues": [
          "1",
          "2",
          "3",
          "4",
          "98"
        ],
        "enumLabels": {
          "1": "APR",
          "2": "Principal",
          "3": "Term",
          "4": "Extension",
          "98": "Other"
        }
      },
      {
        "name": "paymentExtendedNumber",
        "index": 70,
        "group": "6. Delinquency, Servicing, Repurchase & Loss",
        "kind": "integer",
        "required": false,
        "repeatable": false,
        "xsdType": "INTEGER_TYPE_8_A"
      },
      {
        "name": "repossessedIndicator",
        "index": 71,
        "group": "6. Delinquency, Servicing, Repurchase & Loss",
        "kind": "boolean",
        "required": false,
        "repeatable": false,
        "xsdType": "TRUE_FALSE_TYPE"
      },
      {
        "name": "repossessedProceedsAmount",
        "index": 72,
        "group": "6. Delinquency, Servicing, Repurchase & Loss",
        "kind": "decimal",
        "required": false,
        "repeatable": false,
        "xsdType": "DECIMAL_TYPE20_8"
      }
    ]
  },
  "AutoLease": {
    "id": "AutoLease",
    "code": "ABS-AUTOLEASE",
    "label": "Auto Lease (66 fields \u00b7 Item 4)",
    "shortLabel": "AutoLease",
    "beginDateField": "reportingPeriodBeginDate",
    "endDateField": "reportingPeriodEndDate",
    "balanceField": "reportingPeriodEndingActualBalanceAmount",
    "origAmountField": "acquisitionCost",
    "entityField": "originatorName",
    "xsdFile": "eis_ABS_AutoLeaseAssetData.xsd",
    "xsdSha256": "9df3b6681822802dccded2e9973fa8c7a1684b363061e3c92145032543cb33b8",
    "targetNamespace": "http://www.sec.gov/edgar/document/absee/autolease/assetdata",
    "fieldCount": 66,
    "nodeCount": 68,
    "repeatableFields": [
      "subvented",
      "zeroBalanceCode",
      "repurchaseOrReplacementReasonCode",
      "modificationTypeCode",
      "terminationIndicator"
    ],
    "groups": [
      "1. Asset ID & Reporting Period",
      "2. Origination & Lease Terms",
      "3. Vehicle Collateral & Residuals",
      "4. Lessee Profile",
      "5. Securitization Value & Activity",
      "6. Delinquency, Repurchase, Mod & Termination"
    ],
    "fields": [
      {
        "name": "assetTypeNumber",
        "index": 1,
        "group": "1. Asset ID & Reporting Period",
        "kind": "string",
        "required": true,
        "repeatable": false,
        "xsdType": "STRING_100_TYPE",
        "minLength": 1,
        "maxLength": 100
      },
      {
        "name": "assetNumber",
        "index": 2,
        "group": "1. Asset ID & Reporting Period",
        "kind": "string",
        "required": true,
        "repeatable": false,
        "xsdType": "STRING_25_TYPE",
        "minLength": 1,
        "maxLength": 25
      },
      {
        "name": "reportingPeriodBeginDate",
        "index": 3,
        "group": "1. Asset ID & Reporting Period",
        "kind": "date_mdy",
        "required": false,
        "repeatable": false,
        "xsdType": "DATE_TYPE"
      },
      {
        "name": "reportingPeriodEndDate",
        "index": 4,
        "group": "1. Asset ID & Reporting Period",
        "kind": "date_mdy",
        "required": false,
        "repeatable": false,
        "xsdType": "DATE_TYPE"
      },
      {
        "name": "originatorName",
        "index": 5,
        "group": "2. Origination & Lease Terms",
        "kind": "string",
        "required": false,
        "repeatable": false,
        "xsdType": "STRING_30_TYPE",
        "minLength": 1,
        "maxLength": 30
      },
      {
        "name": "originationDate",
        "index": 6,
        "group": "2. Origination & Lease Terms",
        "kind": "date_my",
        "required": false,
        "repeatable": false,
        "xsdType": "DATE_MM_YYYY_TYPE"
      },
      {
        "name": "acquisitionCost",
        "index": 7,
        "group": "2. Origination & Lease Terms",
        "kind": "decimal",
        "required": false,
        "repeatable": false,
        "xsdType": "DECIMAL_TYPE20_8"
      },
      {
        "name": "originalLeaseTermNumber",
        "index": 8,
        "group": "2. Origination & Lease Terms",
        "kind": "integer",
        "required": false,
        "repeatable": false,
        "xsdType": "INTEGER_TYPE_8_A"
      },
      {
        "name": "scheduledTerminationDate",
        "index": 9,
        "group": "2. Origination & Lease Terms",
        "kind": "date_my",
        "required": false,
        "repeatable": false,
        "xsdType": "DATE_MM_YYYY_TYPE"
      },
      {
        "name": "originalFirstPaymentDate",
        "index": 10,
        "group": "2. Origination & Lease Terms",
        "kind": "date_my",
        "required": false,
        "repeatable": false,
        "xsdType": "DATE_MM_YYYY_TYPE"
      },
      {
        "name": "underwritingIndicator",
        "index": 11,
        "group": "2. Origination & Lease Terms",
        "kind": "boolean",
        "required": false,
        "repeatable": false,
        "xsdType": "TRUE_FALSE_TYPE"
      },
      {
        "name": "gracePeriod",
        "index": 12,
        "group": "2. Origination & Lease Terms",
        "kind": "integer",
        "required": false,
        "repeatable": false,
        "xsdType": "INTEGER_TYPE_8_A"
      },
      {
        "name": "paymentTypeCode",
        "index": 13,
        "group": "2. Origination & Lease Terms",
        "kind": "enum",
        "required": false,
        "repeatable": false,
        "xsdType": "PYMNT_TYP_CODE_TYPE",
        "enumValues": [
          "1",
          "2",
          "3",
          "4",
          "98"
        ],
        "enumLabels": {
          "1": "Bi-Weekly",
          "2": "Monthly",
          "3": "Quarterly",
          "4": "Prepaid",
          "98": "Other"
        }
      },
      {
        "name": "subvented",
        "index": 14,
        "group": "2. Origination & Lease Terms",
        "kind": "enum",
        "required": false,
        "repeatable": true,
        "xsdType": "SUBVNT_CODE_TYPE",
        "enumValues": [
          "0",
          "1",
          "2",
          "98"
        ],
        "enumLabels": {
          "0": "No",
          "1": "Yes - Rate or Finance Charge Subvention",
          "2": "Yes - Residual Subvention",
          "98": "Yes - Other"
        }
      },
      {
        "name": "vehicleManufacturerName",
        "index": 15,
        "group": "3. Vehicle Collateral & Residuals",
        "kind": "string",
        "required": false,
        "repeatable": false,
        "xsdType": "STRING_30_TYPE",
        "minLength": 1,
        "maxLength": 30
      },
      {
        "name": "vehicleModelName",
        "index": 16,
        "group": "3. Vehicle Collateral & Residuals",
        "kind": "string",
        "required": false,
        "repeatable": false,
        "xsdType": "STRING_30_TYPE",
        "minLength": 1,
        "maxLength": 30
      },
      {
        "name": "vehicleNewUsedCode",
        "index": 17,
        "group": "3. Vehicle Collateral & Residuals",
        "kind": "enum",
        "required": false,
        "repeatable": false,
        "xsdType": "VHCL_NEW_USED_CODE_TYPE",
        "enumValues": [
          "1",
          "2"
        ],
        "enumLabels": {
          "1": "New",
          "2": "Used"
        }
      },
      {
        "name": "vehicleModelYear",
        "index": 18,
        "group": "3. Vehicle Collateral & Residuals",
        "kind": "string",
        "required": false,
        "repeatable": false,
        "xsdType": "STRING_4_TYPE",
        "minLength": 1,
        "maxLength": 4
      },
      {
        "name": "vehicleTypeCode",
        "index": 19,
        "group": "3. Vehicle Collateral & Residuals",
        "kind": "enum",
        "required": false,
        "repeatable": false,
        "xsdType": "VHCL_TYP_CODE_TYPE",
        "enumValues": [
          "1",
          "2",
          "3",
          "4",
          "98",
          "99"
        ],
        "enumLabels": {
          "1": "Car",
          "2": "Truck",
          "3": "SUV",
          "4": "Motorcycle",
          "98": "Other",
          "99": "Unknown"
        }
      },
      {
        "name": "vehicleValueAmount",
        "index": 20,
        "group": "3. Vehicle Collateral & Residuals",
        "kind": "decimal",
        "required": false,
        "repeatable": false,
        "xsdType": "DECIMAL_TYPE20_8"
      },
      {
        "name": "vehicleValueSourceCode",
        "index": 21,
        "group": "3. Vehicle Collateral & Residuals",
        "kind": "enum",
        "required": false,
        "repeatable": false,
        "xsdType": "VHCL_VAL_SRC_CODE_TYPE",
        "enumValues": [
          "1",
          "2",
          "3",
          "98"
        ],
        "enumLabels": {
          "1": "Invoice price",
          "2": "MSRP",
          "3": "Kelly Blue Book",
          "98": "Other"
        }
      },
      {
        "name": "baseResidualValue",
        "index": 22,
        "group": "3. Vehicle Collateral & Residuals",
        "kind": "decimal",
        "required": false,
        "repeatable": false,
        "xsdType": "DECIMAL_TYPE20_8"
      },
      {
        "name": "baseResidualSourceCode",
        "index": 23,
        "group": "3. Vehicle Collateral & Residuals",
        "kind": "enum",
        "required": false,
        "repeatable": false,
        "xsdType": "BS_RESDL_SRC_CODE_TYPE",
        "enumValues": [
          "1",
          "2",
          "98"
        ],
        "enumLabels": {
          "1": "Black Book",
          "2": "Automotive Lease Guide",
          "98": "Other"
        }
      },
      {
        "name": "contractResidualValue",
        "index": 24,
        "group": "3. Vehicle Collateral & Residuals",
        "kind": "decimal",
        "required": false,
        "repeatable": false,
        "xsdType": "DECIMAL_TYPE20_8"
      },
      {
        "name": "lesseeCreditScoreType",
        "index": 25,
        "group": "4. Lessee Profile",
        "kind": "string",
        "required": false,
        "repeatable": false,
        "xsdType": "STRING_35_TYPE",
        "minLength": 1,
        "maxLength": 35
      },
      {
        "name": "lesseeCreditScore",
        "index": 26,
        "group": "4. Lessee Profile",
        "kind": "string",
        "required": false,
        "repeatable": false,
        "xsdType": "STRING_20_TYPE",
        "minLength": 1,
        "maxLength": 20
      },
      {
        "name": "lesseeIncomeVerificationLevelCode",
        "index": 27,
        "group": "4. Lessee Profile",
        "kind": "enum",
        "required": false,
        "repeatable": false,
        "xsdType": "LSSE_INCM_VRFCTN_LVL_CODE_TYPE",
        "enumValues": [
          "1",
          "2",
          "3",
          "4",
          "5"
        ],
        "enumLabels": {
          "1": "Not stated, not verified",
          "2": "Stated, not verified",
          "3": "Stated, verified but not to level 4 or level 5",
          "4": "Stated, \"level 4\" verified Level 4 income verification = Previou",
          "5": "Stated, \"level 5\" verified Level 5 income verification = 24 mont"
        }
      },
      {
        "name": "lesseeEmploymentVerificationCode",
        "index": 28,
        "group": "4. Lessee Profile",
        "kind": "enum",
        "required": false,
        "repeatable": false,
        "xsdType": "LSSE_EMPLOY_VRFCTN_CODE_TYPE",
        "enumValues": [
          "1",
          "2",
          "3"
        ],
        "enumLabels": {
          "1": "Not stated, not verified",
          "2": "Stated, not verified",
          "3": "Stated, level 3 verified Level 3 verified = Direct independent v"
        }
      },
      {
        "name": "coLesseePresentIndicator",
        "index": 29,
        "group": "4. Lessee Profile",
        "kind": "boolean",
        "required": false,
        "repeatable": false,
        "xsdType": "TRUE_FALSE_TYPE"
      },
      {
        "name": "paymentToIncomePercentage",
        "index": 30,
        "group": "4. Lessee Profile",
        "kind": "decimal",
        "required": false,
        "repeatable": false,
        "xsdType": "DECIMAL_TYPE20_8"
      },
      {
        "name": "lesseeGeographicLocation",
        "index": 31,
        "group": "4. Lessee Profile",
        "kind": "string",
        "required": false,
        "repeatable": false,
        "xsdType": "STRING_100_TYPE",
        "minLength": 1,
        "maxLength": 100
      },
      {
        "name": "assetAddedIndicator",
        "index": 32,
        "group": "5. Securitization Value & Activity",
        "kind": "boolean",
        "required": false,
        "repeatable": false,
        "xsdType": "TRUE_FALSE_TYPE"
      },
      {
        "name": "remainingTermNumber",
        "index": 33,
        "group": "5. Securitization Value & Activity",
        "kind": "integer",
        "required": false,
        "repeatable": false,
        "xsdType": "INTEGER_TYPE_8_A"
      },
      {
        "name": "reportingPeriodModificationIndicator",
        "index": 34,
        "group": "5. Securitization Value & Activity",
        "kind": "boolean",
        "required": false,
        "repeatable": false,
        "xsdType": "TRUE_FALSE_TYPE"
      },
      {
        "name": "servicingAdvanceMethodCode",
        "index": 35,
        "group": "5. Securitization Value & Activity",
        "kind": "enum",
        "required": false,
        "repeatable": false,
        "xsdType": "SRVC_ADV_METH_CODE_TYPE",
        "enumValues": [
          "1",
          "2",
          "3",
          "4",
          "99"
        ],
        "enumLabels": {
          "1": "No advancing",
          "2": "Interest only",
          "3": "Principal only",
          "4": "Principal and Interest",
          "99": "Unknown"
        }
      },
      {
        "name": "reportingPeriodSecuritizationValueAmount",
        "index": 36,
        "group": "5. Securitization Value & Activity",
        "kind": "decimal",
        "required": false,
        "repeatable": false,
        "xsdType": "DECIMAL_TYPE20_8"
      },
      {
        "name": "securitizationDiscountRate",
        "index": 37,
        "group": "5. Securitization Value & Activity",
        "kind": "decimal",
        "required": false,
        "repeatable": false,
        "xsdType": "DECIMAL_TYPE20_8"
      },
      {
        "name": "nextReportingPeriodPaymentAmountDue",
        "index": 38,
        "group": "5. Securitization Value & Activity",
        "kind": "decimal",
        "required": false,
        "repeatable": false,
        "xsdType": "DECIMAL_TYPE20_8"
      },
      {
        "name": "servicingFeePercentage",
        "index": 39,
        "group": "5. Securitization Value & Activity",
        "kind": "decimal",
        "required": false,
        "repeatable": false,
        "xsdType": "DECIMAL_TYPE20_8"
      },
      {
        "name": "servicingFlatFeeAmount",
        "index": 40,
        "group": "5. Securitization Value & Activity",
        "kind": "decimal",
        "required": false,
        "repeatable": false,
        "xsdType": "DECIMAL_TYPE20_8"
      },
      {
        "name": "otherLeaseLevelServicingFeesRetainedAmount",
        "index": 41,
        "group": "5. Securitization Value & Activity",
        "kind": "decimal",
        "required": false,
        "repeatable": false,
        "xsdType": "DECIMAL_TYPE20_8"
      },
      {
        "name": "otherAssessedUncollectedServicerFeeAmount",
        "index": 42,
        "group": "5. Securitization Value & Activity",
        "kind": "decimal",
        "required": false,
        "repeatable": false,
        "xsdType": "DECIMAL_TYPE20_8"
      },
      {
        "name": "reportingPeriodEndingActualBalanceAmount",
        "index": 43,
        "group": "5. Securitization Value & Activity",
        "kind": "decimal",
        "required": false,
        "repeatable": false,
        "xsdType": "DECIMAL_TYPE20_8"
      },
      {
        "name": "reportingPeriodScheduledPaymentAmount",
        "index": 44,
        "group": "5. Securitization Value & Activity",
        "kind": "decimal",
        "required": false,
        "repeatable": false,
        "xsdType": "DECIMAL_TYPE20_8"
      },
      {
        "name": "totalActualAmountPaid",
        "index": 45,
        "group": "5. Securitization Value & Activity",
        "kind": "decimal",
        "required": false,
        "repeatable": false,
        "xsdType": "DECIMAL_TYPE20_8"
      },
      {
        "name": "actualOtherCollectedAmount",
        "index": 46,
        "group": "5. Securitization Value & Activity",
        "kind": "decimal",
        "required": false,
        "repeatable": false,
        "xsdType": "DECIMAL_TYPE20_8"
      },
      {
        "name": "reportingPeriodEndActualSecuritizationAmount",
        "index": 47,
        "group": "5. Securitization Value & Activity",
        "kind": "decimal",
        "required": false,
        "repeatable": false,
        "xsdType": "DECIMAL_TYPE20_8"
      },
      {
        "name": "servicerAdvancedAmount",
        "index": 48,
        "group": "5. Securitization Value & Activity",
        "kind": "decimal",
        "required": false,
        "repeatable": false,
        "xsdType": "DECIMAL_TYPE20_8"
      },
      {
        "name": "paidThroughDate",
        "index": 49,
        "group": "5. Securitization Value & Activity",
        "kind": "date_mdy",
        "required": false,
        "repeatable": false,
        "xsdType": "DATE_TYPE"
      },
      {
        "name": "zeroBalanceEffectiveDate",
        "index": 50,
        "group": "6. Delinquency, Repurchase, Mod & Termination",
        "kind": "date_my",
        "required": false,
        "repeatable": false,
        "xsdType": "DATE_MM_YYYY_TYPE"
      },
      {
        "name": "zeroBalanceCode",
        "index": 51,
        "group": "6. Delinquency, Repurchase, Mod & Termination",
        "kind": "enum",
        "required": false,
        "repeatable": true,
        "xsdType": "ZERO_BAL_CODE_TYPE",
        "enumValues": [
          "1",
          "2",
          "3",
          "4",
          "99"
        ],
        "enumLabels": {
          "1": "Terminated",
          "2": "Repurchased or Replaced",
          "3": "Charged-off",
          "4": "Servicing Transfer",
          "99": "Unavailable"
        }
      },
      {
        "name": "currentDelinquencyStatus",
        "index": 52,
        "group": "6. Delinquency, Repurchase, Mod & Termination",
        "kind": "integer",
        "required": false,
        "repeatable": false,
        "xsdType": "INTEGER_TYPE_8_A"
      },
      {
        "name": "primaryLeaseServicerName",
        "index": 53,
        "group": "6. Delinquency, Repurchase, Mod & Termination",
        "kind": "string",
        "required": false,
        "repeatable": false,
        "xsdType": "STRING_30_TYPE",
        "minLength": 1,
        "maxLength": 30
      },
      {
        "name": "mostRecentServicingTransferReceivedDate",
        "index": 54,
        "group": "6. Delinquency, Repurchase, Mod & Termination",
        "kind": "date_my",
        "required": false,
        "repeatable": false,
        "xsdType": "DATE_MM_YYYY_TYPE"
      },
      {
        "name": "assetSubjectDemandIndicator",
        "index": 55,
        "group": "6. Delinquency, Repurchase, Mod & Termination",
        "kind": "boolean",
        "required": false,
        "repeatable": false,
        "xsdType": "TRUE_FALSE_TYPE"
      },
      {
        "name": "assetSubjectDemandStatusCode",
        "index": 56,
        "group": "6. Delinquency, Repurchase, Mod & Termination",
        "kind": "enum",
        "required": false,
        "repeatable": false,
        "xsdType": "REPRCH_STAT_ASSET_SUBJ_DMAND_CODE_TYPE",
        "enumValues": [
          "0",
          "1",
          "2",
          "3",
          "4",
          "98"
        ],
        "enumLabels": {
          "0": "Asset Pending Repurchase or Replacement",
          "1": "Asset Was Repurchased or Replaced",
          "2": "Demand in Dispute",
          "3": "Demand Withdrawn",
          "4": "Demand Rejected",
          "98": "Other"
        }
      },
      {
        "name": "repurchaseAmount",
        "index": 57,
        "group": "6. Delinquency, Repurchase, Mod & Termination",
        "kind": "decimal",
        "required": false,
        "repeatable": false,
        "xsdType": "DECIMAL_TYPE20_8"
      },
      {
        "name": "DemandResolutionDate",
        "index": 58,
        "group": "6. Delinquency, Repurchase, Mod & Termination",
        "kind": "date_mdy",
        "required": false,
        "repeatable": false,
        "xsdType": "DATE_TYPE"
      },
      {
        "name": "repurchaserName",
        "index": 59,
        "group": "6. Delinquency, Repurchase, Mod & Termination",
        "kind": "string",
        "required": false,
        "repeatable": false,
        "xsdType": "STRING_30_TYPE",
        "minLength": 1,
        "maxLength": 30
      },
      {
        "name": "repurchaseOrReplacementReasonCode",
        "index": 60,
        "group": "6. Delinquency, Repurchase, Mod & Termination",
        "kind": "enum",
        "required": false,
        "repeatable": true,
        "xsdType": "REPRCH_RPLC_REASN_CODE_TYPE",
        "enumValues": [
          "1",
          "2",
          "3",
          "4",
          "5",
          "98",
          "99"
        ],
        "enumLabels": {
          "1": "Fraud",
          "2": "Early Payment Default",
          "3": "Other Recourse Obligation",
          "4": "Reps/Warrants Breach",
          "5": "Servicer Breach",
          "98": "Other",
          "99": "Unknown"
        }
      },
      {
        "name": "chargedOffAmount",
        "index": 61,
        "group": "6. Delinquency, Repurchase, Mod & Termination",
        "kind": "decimal",
        "required": false,
        "repeatable": false,
        "xsdType": "DECIMAL_TYPE20_8"
      },
      {
        "name": "modificationTypeCode",
        "index": 62,
        "group": "6. Delinquency, Repurchase, Mod & Termination",
        "kind": "enum",
        "required": false,
        "repeatable": true,
        "xsdType": "MOD_TYP_CODE_TYPE",
        "enumValues": [
          "1",
          "2",
          "3",
          "98"
        ],
        "enumLabels": {
          "1": "Payment Amount",
          "2": "Term",
          "3": "Extension",
          "98": "Other"
        }
      },
      {
        "name": "leaseExtended",
        "index": 63,
        "group": "6. Delinquency, Repurchase, Mod & Termination",
        "kind": "integer",
        "required": false,
        "repeatable": false,
        "xsdType": "INTEGER_TYPE_8_A"
      },
      {
        "name": "terminationIndicator",
        "index": 64,
        "group": "6. Delinquency, Repurchase, Mod & Termination",
        "kind": "enum",
        "required": false,
        "repeatable": true,
        "xsdType": "TERMNTN_CODE_TYPE",
        "enumValues": [
          "1",
          "2",
          "3",
          "4",
          "98"
        ],
        "enumLabels": {
          "1": "Payoff",
          "2": "Return",
          "3": "Repossession",
          "4": "Repurchase",
          "98": "Other"
        }
      },
      {
        "name": "excessFeeAmount",
        "index": 65,
        "group": "6. Delinquency, Repurchase, Mod & Termination",
        "kind": "decimal",
        "required": false,
        "repeatable": false,
        "xsdType": "DECIMAL_TYPE20_8"
      },
      {
        "name": "liquidationProceedsAmount",
        "index": 66,
        "group": "6. Delinquency, Repurchase, Mod & Termination",
        "kind": "decimal",
        "required": false,
        "repeatable": false,
        "xsdType": "DECIMAL_TYPE20_8"
      }
    ]
  },
  "DebtSecurities": {
    "id": "DebtSecurities",
    "code": "ABS-DS",
    "label": "Debt Securities (60 fields \u00b7 Item 5)",
    "shortLabel": "DebtSecurities",
    "beginDateField": "reportPeriodBeginningDate",
    "endDateField": "reportPeriodEndDate",
    "balanceField": "endReportingPeriodActualBalanceAmount",
    "origAmountField": "originalSecurityAmount",
    "entityField": "issuerName",
    "xsdFile": "eis_ABS_DebtSecuritiesAssetData.xsd",
    "xsdSha256": "17642114fb7988afbe00a98030a5fdfc78b640d45e59b425ee8b857690919b36",
    "targetNamespace": "http://www.sec.gov/edgar/document/absee/debtsecurities/assetdata",
    "fieldCount": 60,
    "nodeCount": 62,
    "repeatableFields": [
      "repurchaseReplacementReasonCode"
    ],
    "groups": [
      "1. Asset ID & Reporting Period",
      "2. Issuance & Rate Terms",
      "3. Security, Trustee, File# & CIK",
      "4. Balances, Collections & Servicing Fees",
      "5. Zero Balance, Delinquency & Repurchase"
    ],
    "fields": [
      {
        "name": "assetTypeNumber",
        "index": 1,
        "group": "1. Asset ID & Reporting Period",
        "kind": "string",
        "required": true,
        "repeatable": false,
        "xsdType": "STRING_100_TYPE",
        "minLength": 1,
        "maxLength": 100
      },
      {
        "name": "assetNumber",
        "index": 2,
        "group": "1. Asset ID & Reporting Period",
        "kind": "string",
        "required": true,
        "repeatable": false,
        "xsdType": "STRING_25_TYPE",
        "minLength": 1,
        "maxLength": 25
      },
      {
        "name": "assetGroupNumber",
        "index": 3,
        "group": "1. Asset ID & Reporting Period",
        "kind": "integer",
        "required": false,
        "repeatable": false,
        "xsdType": "INTEGER_TYPE_8_A"
      },
      {
        "name": "reportPeriodBeginningDate",
        "index": 4,
        "group": "1. Asset ID & Reporting Period",
        "kind": "date_mdy",
        "required": false,
        "repeatable": false,
        "xsdType": "DATE_TYPE"
      },
      {
        "name": "reportPeriodEndDate",
        "index": 5,
        "group": "1. Asset ID & Reporting Period",
        "kind": "date_mdy",
        "required": false,
        "repeatable": false,
        "xsdType": "DATE_TYPE"
      },
      {
        "name": "issuerName",
        "index": 6,
        "group": "2. Issuance & Rate Terms",
        "kind": "string",
        "required": false,
        "repeatable": false,
        "xsdType": "STRING_150_TYPE",
        "minLength": 1,
        "maxLength": 150
      },
      {
        "name": "originalIssuanceDate",
        "index": 7,
        "group": "2. Issuance & Rate Terms",
        "kind": "date_my",
        "required": false,
        "repeatable": false,
        "xsdType": "DATE_MM_YYYY_TYPE"
      },
      {
        "name": "originalSecurityAmount",
        "index": 8,
        "group": "2. Issuance & Rate Terms",
        "kind": "decimal",
        "required": false,
        "repeatable": false,
        "xsdType": "DECIMAL_TYPE20_8"
      },
      {
        "name": "originalSecurityTermNumber",
        "index": 9,
        "group": "2. Issuance & Rate Terms",
        "kind": "integer",
        "required": false,
        "repeatable": false,
        "xsdType": "INTEGER_TYPE_8_A"
      },
      {
        "name": "securityMaturityDate",
        "index": 10,
        "group": "2. Issuance & Rate Terms",
        "kind": "date_my",
        "required": false,
        "repeatable": false,
        "xsdType": "DATE_MM_YYYY_TYPE"
      },
      {
        "name": "originalAmortizationTermNumber",
        "index": 11,
        "group": "2. Issuance & Rate Terms",
        "kind": "integer",
        "required": false,
        "repeatable": false,
        "xsdType": "INTEGER_TYPE_8_A"
      },
      {
        "name": "originalInterestRatePercentage",
        "index": 12,
        "group": "2. Issuance & Rate Terms",
        "kind": "decimal",
        "required": false,
        "repeatable": false,
        "xsdType": "DECIMAL_TYPE20_8"
      },
      {
        "name": "accrualTypeCode",
        "index": 13,
        "group": "2. Issuance & Rate Terms",
        "kind": "enum",
        "required": false,
        "repeatable": false,
        "xsdType": "ACCRL_TYP_CODE_TYPE",
        "enumValues": [
          "1",
          "2",
          "3",
          "4",
          "5",
          "6",
          "7",
          "98"
        ],
        "enumLabels": {
          "1": "30/360",
          "2": "Actual/365",
          "3": "Actual/360",
          "4": "Actual/Actual",
          "5": "Actual/366",
          "6": "Simple",
          "7": "78's",
          "98": "Other"
        }
      },
      {
        "name": "interestRateTypeCode",
        "index": 14,
        "group": "2. Issuance & Rate Terms",
        "kind": "enum",
        "required": false,
        "repeatable": false,
        "xsdType": "INTR_RT_TYP_CODE_TYPE",
        "enumValues": [
          "1",
          "2",
          "3",
          "98"
        ],
        "enumLabels": {
          "1": "Fixed",
          "2": "Adjustable",
          "3": "Step",
          "98": "Other"
        }
      },
      {
        "name": "originalInterestOnlyTermNumber",
        "index": 15,
        "group": "2. Issuance & Rate Terms",
        "kind": "integer",
        "required": false,
        "repeatable": false,
        "xsdType": "INTEGER_TYPE_8_A"
      },
      {
        "name": "firstPaymentDate",
        "index": 16,
        "group": "2. Issuance & Rate Terms",
        "kind": "date_my",
        "required": false,
        "repeatable": false,
        "xsdType": "DATE_MM_YYYY_TYPE"
      },
      {
        "name": "underwritingIndicator",
        "index": 17,
        "group": "2. Issuance & Rate Terms",
        "kind": "boolean",
        "required": false,
        "repeatable": false,
        "xsdType": "TRUE_FALSE_TYPE"
      },
      {
        "name": "securityTitleName",
        "index": 18,
        "group": "3. Security, Trustee, File# & CIK",
        "kind": "string",
        "required": false,
        "repeatable": false,
        "xsdType": "STRING_150_TYPE",
        "minLength": 1,
        "maxLength": 150
      },
      {
        "name": "denominationNumber",
        "index": 19,
        "group": "3. Security, Trustee, File# & CIK",
        "kind": "decimal",
        "required": false,
        "repeatable": false,
        "xsdType": "DECIMAL_TYPE20_8"
      },
      {
        "name": "currencyName",
        "index": 20,
        "group": "3. Security, Trustee, File# & CIK",
        "kind": "string",
        "required": false,
        "repeatable": false,
        "xsdType": "STRING_100_TYPE",
        "minLength": 1,
        "maxLength": 100
      },
      {
        "name": "trusteeName",
        "index": 21,
        "group": "3. Security, Trustee, File# & CIK",
        "kind": "string",
        "required": false,
        "repeatable": false,
        "xsdType": "STRING_100_TYPE",
        "minLength": 1,
        "maxLength": 100
      },
      {
        "name": "secFileNumber",
        "index": 22,
        "group": "3. Security, Trustee, File# & CIK",
        "kind": "file_number",
        "required": false,
        "repeatable": false,
        "xsdType": "STRING_15_TYPE",
        "minLength": 1,
        "maxLength": 15
      },
      {
        "name": "cik",
        "index": 23,
        "group": "3. Security, Trustee, File# & CIK",
        "kind": "cik",
        "required": false,
        "repeatable": false,
        "xsdType": "STRING_10_TYPE",
        "minLength": 1,
        "maxLength": 10
      },
      {
        "name": "callableIndicator",
        "index": 24,
        "group": "3. Security, Trustee, File# & CIK",
        "kind": "boolean",
        "required": false,
        "repeatable": false,
        "xsdType": "TRUE_FALSE_TYPE"
      },
      {
        "name": "paymentFrequencyCode",
        "index": 25,
        "group": "3. Security, Trustee, File# & CIK",
        "kind": "enum",
        "required": false,
        "repeatable": false,
        "xsdType": "PYMNT_FREQ_CODE_TYPE",
        "enumValues": [
          "1",
          "2",
          "3",
          "4",
          "5",
          "6"
        ],
        "enumLabels": {
          "1": "Monthly",
          "2": "Quaterly",
          "3": "Semi-annually",
          "4": "Annually",
          "5": "Daily",
          "6": "Irregular"
        }
      },
      {
        "name": "zeroCouponIndicator",
        "index": 26,
        "group": "3. Security, Trustee, File# & CIK",
        "kind": "boolean",
        "required": false,
        "repeatable": false,
        "xsdType": "TRUE_FALSE_TYPE"
      },
      {
        "name": "assetAddedIndicator",
        "index": 27,
        "group": "4. Balances, Collections & Servicing Fees",
        "kind": "boolean",
        "required": false,
        "repeatable": false,
        "xsdType": "TRUE_FALSE_TYPE"
      },
      {
        "name": "assetModifiedIndicator",
        "index": 28,
        "group": "4. Balances, Collections & Servicing Fees",
        "kind": "boolean",
        "required": false,
        "repeatable": false,
        "xsdType": "TRUE_FALSE_TYPE"
      },
      {
        "name": "reportPeriodBeginningAssetBalanceAmount",
        "index": 29,
        "group": "4. Balances, Collections & Servicing Fees",
        "kind": "decimal",
        "required": false,
        "repeatable": false,
        "xsdType": "DECIMAL_TYPE20_8"
      },
      {
        "name": "reportPeriodBeginningScheduledAssetBalanceAmount",
        "index": 30,
        "group": "4. Balances, Collections & Servicing Fees",
        "kind": "decimal",
        "required": false,
        "repeatable": false,
        "xsdType": "DECIMAL_TYPE20_8"
      },
      {
        "name": "reportPeriodScheduledPaymentAmount",
        "index": 31,
        "group": "4. Balances, Collections & Servicing Fees",
        "kind": "decimal",
        "required": false,
        "repeatable": false,
        "xsdType": "DECIMAL_TYPE20_8"
      },
      {
        "name": "reportPeriodInterestRatePercentage",
        "index": 32,
        "group": "4. Balances, Collections & Servicing Fees",
        "kind": "decimal",
        "required": false,
        "repeatable": false,
        "xsdType": "DECIMAL_TYPE20_8"
      },
      {
        "name": "totalActualPaidAmount",
        "index": 33,
        "group": "4. Balances, Collections & Servicing Fees",
        "kind": "decimal",
        "required": false,
        "repeatable": false,
        "xsdType": "DECIMAL_TYPE20_8"
      },
      {
        "name": "actualInterestCollectionAmount",
        "index": 34,
        "group": "4. Balances, Collections & Servicing Fees",
        "kind": "decimal",
        "required": false,
        "repeatable": false,
        "xsdType": "DECIMAL_TYPE20_8"
      },
      {
        "name": "actualPrincipalCollectedAmount",
        "index": 35,
        "group": "4. Balances, Collections & Servicing Fees",
        "kind": "decimal",
        "required": false,
        "repeatable": false,
        "xsdType": "DECIMAL_TYPE20_8"
      },
      {
        "name": "actualOtherCollectionAmount",
        "index": 36,
        "group": "4. Balances, Collections & Servicing Fees",
        "kind": "decimal",
        "required": false,
        "repeatable": false,
        "xsdType": "DECIMAL_TYPE20_8"
      },
      {
        "name": "otherPrincipalAdjustmentAmount",
        "index": 37,
        "group": "4. Balances, Collections & Servicing Fees",
        "kind": "decimal",
        "required": false,
        "repeatable": false,
        "xsdType": "DECIMAL_TYPE20_8"
      },
      {
        "name": "otherInterestAdjustmentAmount",
        "index": 38,
        "group": "4. Balances, Collections & Servicing Fees",
        "kind": "decimal",
        "required": false,
        "repeatable": false,
        "xsdType": "DECIMAL_TYPE20_8"
      },
      {
        "name": "scheduledInterestAmount",
        "index": 39,
        "group": "4. Balances, Collections & Servicing Fees",
        "kind": "decimal",
        "required": false,
        "repeatable": false,
        "xsdType": "DECIMAL_TYPE20_8"
      },
      {
        "name": "scheduledPrincipalAmount",
        "index": 40,
        "group": "4. Balances, Collections & Servicing Fees",
        "kind": "decimal",
        "required": false,
        "repeatable": false,
        "xsdType": "DECIMAL_TYPE20_8"
      },
      {
        "name": "endReportingPeriodActualBalanceAmount",
        "index": 41,
        "group": "4. Balances, Collections & Servicing Fees",
        "kind": "decimal",
        "required": false,
        "repeatable": false,
        "xsdType": "DECIMAL_TYPE20_8"
      },
      {
        "name": "endReportingPeriodScheduledBalanceAmount",
        "index": 42,
        "group": "4. Balances, Collections & Servicing Fees",
        "kind": "decimal",
        "required": false,
        "repeatable": false,
        "xsdType": "DECIMAL_TYPE20_8"
      },
      {
        "name": "servicingFeePercentage",
        "index": 43,
        "group": "4. Balances, Collections & Servicing Fees",
        "kind": "decimal",
        "required": false,
        "repeatable": false,
        "xsdType": "DECIMAL_TYPE20_8"
      },
      {
        "name": "servicingFlatFeeAmount",
        "index": 44,
        "group": "4. Balances, Collections & Servicing Fees",
        "kind": "decimal",
        "required": false,
        "repeatable": false,
        "xsdType": "DECIMAL_TYPE20_8"
      },
      {
        "name": "zeroBalanceCode",
        "index": 45,
        "group": "5. Zero Balance, Delinquency & Repurchase",
        "kind": "enum",
        "required": false,
        "repeatable": false,
        "xsdType": "ZERO_BAL_CODE_TYPE",
        "enumValues": [
          "1",
          "2",
          "98",
          "99"
        ],
        "enumLabels": {
          "1": "Prepaid or Matured",
          "2": "Repurchased or Replaced",
          "98": "Other",
          "99": "Unavailable"
        }
      },
      {
        "name": "zeroBalanceEffectiveDate",
        "index": 46,
        "group": "5. Zero Balance, Delinquency & Repurchase",
        "kind": "date_my",
        "required": false,
        "repeatable": false,
        "xsdType": "DATE_MM_YYYY_TYPE"
      },
      {
        "name": "remainingTermToMaturityNumber",
        "index": 47,
        "group": "5. Zero Balance, Delinquency & Repurchase",
        "kind": "integer",
        "required": false,
        "repeatable": false,
        "xsdType": "INTEGER_TYPE_8_A"
      },
      {
        "name": "currentDelinquentStatusNumber",
        "index": 48,
        "group": "5. Zero Balance, Delinquency & Repurchase",
        "kind": "integer",
        "required": false,
        "repeatable": false,
        "xsdType": "INTEGER_TYPE_8_A"
      },
      {
        "name": "paymentPastDueDaysNumber",
        "index": 49,
        "group": "5. Zero Balance, Delinquency & Repurchase",
        "kind": "integer",
        "required": false,
        "repeatable": false,
        "xsdType": "INTEGER_TYPE_8_A"
      },
      {
        "name": "paymentPastDueNumber",
        "index": 50,
        "group": "5. Zero Balance, Delinquency & Repurchase",
        "kind": "integer",
        "required": false,
        "repeatable": false,
        "xsdType": "INTEGER_TYPE_8_A"
      },
      {
        "name": "nextReportPeriodPaymentDueAmount",
        "index": 51,
        "group": "5. Zero Balance, Delinquency & Repurchase",
        "kind": "decimal",
        "required": false,
        "repeatable": false,
        "xsdType": "DECIMAL_TYPE20_8"
      },
      {
        "name": "nextDueDate",
        "index": 52,
        "group": "5. Zero Balance, Delinquency & Repurchase",
        "kind": "date_my",
        "required": false,
        "repeatable": false,
        "xsdType": "DATE_MM_YYYY_TYPE"
      },
      {
        "name": "primaryLoanServicerName",
        "index": 53,
        "group": "5. Zero Balance, Delinquency & Repurchase",
        "kind": "string",
        "required": false,
        "repeatable": false,
        "xsdType": "STRING_30_TYPE",
        "minLength": 1,
        "maxLength": 30
      },
      {
        "name": "mostRecentServicingTransferReceivedDate",
        "index": 54,
        "group": "5. Zero Balance, Delinquency & Repurchase",
        "kind": "date_my",
        "required": false,
        "repeatable": false,
        "xsdType": "DATE_MM_YYYY_TYPE"
      },
      {
        "name": "assetSubjectToDemandIndicator",
        "index": 55,
        "group": "5. Zero Balance, Delinquency & Repurchase",
        "kind": "boolean",
        "required": false,
        "repeatable": false,
        "xsdType": "TRUE_FALSE_TYPE"
      },
      {
        "name": "statusAssetSubjectToDemandCode",
        "index": 56,
        "group": "5. Zero Balance, Delinquency & Repurchase",
        "kind": "enum",
        "required": false,
        "repeatable": false,
        "xsdType": "STAT_ASSET_SUBJ_TO_DEMND_CODE_TYPE",
        "enumValues": [
          "0",
          "1",
          "2",
          "3",
          "4",
          "98"
        ],
        "enumLabels": {
          "0": "Asset Pending Repurchase or Replacement (within cure period)",
          "1": "Asset was Repurchased or Replaced",
          "2": "Demand in Dispute",
          "3": "Demand Withdrawn",
          "4": "Demand Rejected",
          "98": "Other"
        }
      },
      {
        "name": "repurchaseAmount",
        "index": 57,
        "group": "5. Zero Balance, Delinquency & Repurchase",
        "kind": "decimal",
        "required": false,
        "repeatable": false,
        "xsdType": "DECIMAL_TYPE20_8"
      },
      {
        "name": "demandResolutionDate",
        "index": 58,
        "group": "5. Zero Balance, Delinquency & Repurchase",
        "kind": "date_mdy",
        "required": false,
        "repeatable": false,
        "xsdType": "DATE_TYPE"
      },
      {
        "name": "repurchaserName",
        "index": 59,
        "group": "5. Zero Balance, Delinquency & Repurchase",
        "kind": "string",
        "required": false,
        "repeatable": false,
        "xsdType": "STRING_150_TYPE",
        "minLength": 1,
        "maxLength": 150
      },
      {
        "name": "repurchaseReplacementReasonCode",
        "index": 60,
        "group": "5. Zero Balance, Delinquency & Repurchase",
        "kind": "enum",
        "required": false,
        "repeatable": true,
        "xsdType": "REPRCH_REPLCMNT_REASN_CODE_TYPE",
        "enumValues": [
          "1",
          "2",
          "3",
          "4",
          "5",
          "98",
          "99"
        ],
        "enumLabels": {
          "1": "Fraud",
          "2": "Early payment default",
          "3": "Other recourse obligation",
          "4": "Reps/warrants breach",
          "5": "Servicer breach",
          "98": "Other",
          "99": "Unknown"
        }
      }
    ]
  }
});

export const NAMESPACE_TO_SCHEMA = Object.freeze(
  Object.fromEntries(SCHEMA_ORDER.map((k) => [SCHEMAS[k].targetNamespace, k]))
);

export function getSchema(id) {
  return SCHEMAS[id] || null;
}

export function getFieldMap(id) {
  const s = getSchema(id);
  if (!s) return new Map();
  return new Map(s.fields.map((f) => [f.name, f]));
}
