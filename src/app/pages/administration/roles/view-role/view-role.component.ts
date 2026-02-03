import { Component, OnDestroy, OnInit } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { IRoleComment, IRoleDetails } from '../../../../core/models/role';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { FacadeService } from '../../../../core/services/facade.service';
import { IRoleDetailsResponse } from '../../../../core/models/roleResponse';
import { SharedModule } from '../../../../shared/shared.module';
import { Status } from '../../../../core/models/status';
import { ReviewDialogComponent } from '../../../../shared/components/review-dialog/review-dialog.component';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-view-role',
  imports: [SharedModule, RouterModule, ReviewDialogComponent],
  templateUrl: './view-role.component.html',
  styleUrl: './view-role.component.scss',
})
export class ViewRoleComponent implements OnInit, OnDestroy {
  roleForm: FormGroup;
  roleId: number;
  roleDetails: IRoleDetails;
  statusEnum = Status;
  previousComments: IRoleComment[];
  headerToReview: string;
  subscription: Subscription;
  constructor(
    public readonly facade: FacadeService,
    private readonly fb: FormBuilder,
    private readonly router: Router,
    private readonly acRoute: ActivatedRoute
  ) {}
  ngOnInit(): void {
    window.scrollTo({ behavior: 'smooth', top: 0 });
    this.subscription = this.acRoute.queryParamMap.subscribe((qParams) => {
      this.roleId = +qParams.get('roleId')!;
      this.formInit();
      this.getRoleDetails();
    });
  }
  formInit() {
    this.roleForm = this.fb.group({
      name: [{ value: null, disabled: true }],
    });
  }
  getRoleDetails() {
    this.facade.rolesService.getRoleById(this.roleId).subscribe({
      next: (res: IRoleDetailsResponse) => {
        this.roleDetails = res.data;
        this.roleForm.controls['name'].setValue(res.data.name);
      },
      error: () => {
        this.router.navigate(['/administration/roles']);
      },
    });
  }
  showReview(header: string, previousComments: any[]) {
    this.headerToReview = header;
    this.previousComments = previousComments;
    this.facade.sharedService.showReviewDialog = true;
  }
  cancel(event: Event) {
    event.preventDefault();
    this.router.navigate(['/administration/roles']);
  }
  ngOnDestroy(): void {
    this.subscription.unsubscribe();
  }
}
