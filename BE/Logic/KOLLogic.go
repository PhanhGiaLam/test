package Logic

import (
	"wan-api-kol-event/DTO"
	"wan-api-kol-event/Initializers"
	"wan-api-kol-event/Models"
)

func GetKolLogic() ([]*DTO.KolDTO, error) {
	var kols []Models.Kol
	result := Initializers.DB.Find(&kols)
	if result.Error != nil {
		return nil, result.Error
	}

	var kolDTOs []*DTO.KolDTO
	for _, k := range kols {
		kdto := &DTO.KolDTO{
			KolID:                k.KolID,
			UserProfileID:        k.UserProfileID,
			Language:             k.Language,
			Education:            k.Education,
			ExpectedSalary:       k.ExpectedSalary,
			ExpectedSalaryEnable: k.ExpectedSalaryEnable,
			ChannelSettingTypeID: k.ChannelSettingTypeID,
			IDFrontURL:           k.IDFrontURL,
			IDBackURL:            k.IDBackURL,
			PortraitURL:          k.PortraitURL,
			RewardID:             k.RewardID,
			PaymentMethodID:      k.PaymentMethodID,
			TestimonialsID:       k.TestimonialsID,
			VerificationStatus:   k.VerificationStatus,
			Enabled:              k.Enabled,
			ActiveDate:           k.ActiveDate,
			Active:               k.Active,
			CreatedBy:            k.CreatedBy,
			CreatedDate:          k.CreatedDate,
			ModifiedBy:           k.ModifiedBy,
			ModifiedDate:         k.ModifiedDate,
			IsRemove:             k.IsRemove,
			IsOnBoarding:         k.IsOnBoarding,
			Code:                 k.Code,
			PortraitRightURL:     k.PortraitRightURL,
			PortraitLeftURL:      k.PortraitLeftURL,
			LivenessStatus:       k.LivenessStatus,
		}
		kolDTOs = append(kolDTOs, kdto)
	}

	return kolDTOs, nil
}
